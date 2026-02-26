using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;

namespace Service.HRMS.CustomeServices.UserService
{
    public class UserService : IUserService
    {
        private readonly IRepository<User> _userRepo;
        private readonly IAuditLogHelper _audit;

        public UserService(
            IRepository<User> userRepo,
            IAuditLogHelper audit)
        {
            _userRepo = userRepo;
            _audit = audit;
        }

        public async Task<UserResponse> CreateAsync(UserViewModel model)
        {
            var email = model.Email.Trim().ToLower();
            var userName = model.UserName.Trim();

            var existing = await _userRepo.FindAsync(u => u.Email.ToLower() == email);

            if (existing.Any())
                throw new BusinessException("Email already exists");

            var user = new User
            {
                Id = Guid.NewGuid(),
                UserName = userName,
                Email = email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(model.Password),
                IsActive = true
            };

            await _userRepo.AddAsync(user);
            await _userRepo.SaveChangesAsync();

            await _audit.LogAsync(
                userId: user.Id,
                action: "CREATE",
                module: "User",
                description: $"User created. UserId={user.Id}, Email={user.Email}, UserName={user.UserName}"
            );

            return Map(user);
        }

        public async Task<IEnumerable<UserResponse>> GetAllAsync()
        {
            return (await _userRepo.GetAllAsync()).Select(Map);
        }

        public async Task<UserResponse?> GetByIdAsync(Guid id)
        {
            var user = await _userRepo.GetByIdAsync(id);
            return user == null ? null : Map(user);
        }

        public async Task DeleteAsync(Guid id)
        {
            var user = await _userRepo.GetByIdAsync(id);
            if (user == null)
                throw new BusinessException("User not found");

            _userRepo.Remove(user);
            await _userRepo.SaveChangesAsync();

            await _audit.LogAsync(
                userId: id,
                action: "DELETE",
                module: "User",
                description: $"User deleted. UserId={id}, Email={user.Email}, UserName={user.UserName}"
            );
        }

        private static UserResponse Map(User u)
        {
            return new UserResponse
            {
                Id = u.Id,
                UserName = u.UserName,
                Email = u.Email,
                IsActive = u.IsActive
            };
        }
    }
}
