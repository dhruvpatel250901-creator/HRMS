using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;

namespace Service.HRMS.CustomeServices.Auth
{
    public class AuthService : IAuthService
    {
        private readonly IRepository<User> _userRepo;
        private readonly IRepository<UserRole> _userRoleRepo;
        private readonly IRepository<Role> _roleRepo;
        private readonly IRepository<Employee> _employeeRepo;
        private readonly IJwtTokenService _jwtTokenService;

        public AuthService(
            IRepository<User> userRepo,
            IRepository<UserRole> userRoleRepo,
            IRepository<Role> roleRepo,
            IRepository<Employee> employeeRepo,
            IJwtTokenService jwtTokenService)
        {
            _userRepo = userRepo;
            _userRoleRepo = userRoleRepo;
            _roleRepo = roleRepo;
            _employeeRepo = employeeRepo;
            _jwtTokenService = jwtTokenService;
        }

        public async Task<AuthResponse> RegisterAsync(RegisterViewModel model)
        {
            var email = model.Email.Trim().ToLower();
            var username = model.UserName.Trim();

            var roleName = string.IsNullOrWhiteSpace(model.Role)
                ? "Employee"
                : model.Role.Trim();

            if ((await _userRepo.FindAsync(u => u.Email.ToLower() == email)).Any())
                throw new BusinessException("Email already registered");

            if ((await _userRepo.FindAsync(u => u.UserName.ToLower() == username.ToLower())).Any())
                throw new BusinessException("Username already taken");

            var role = (await _roleRepo.FindAsync(r => r.Name.ToLower() == roleName.ToLower()))
                .FirstOrDefault()
                ?? throw new BusinessException($"Role '{roleName}' not found. Create role first.");

            var user = new User
            {
                Id = Guid.NewGuid(),
                UserName = username,
                Email = email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(model.Password),
                IsActive = true
            };

            await _userRepo.AddAsync(user);
            await _userRepo.SaveChangesAsync();

            var userRole = new UserRole
            {
                UserId = user.Id,
                RoleId = role.Id
            };

            await _userRoleRepo.AddAsync(userRole);
            await _userRoleRepo.SaveChangesAsync();

            var roles = new List<string> { role.Name };
            var employee = (await _employeeRepo.FindAsync(e =>
                e.UserId == user.Id && !e.IsDeleted))
                .FirstOrDefault();

            var token = _jwtTokenService.GenerateToken(
                user,
                employee?.Id,
                roles
            );

            return new AuthResponse
            {
                UserId = user.Id,
                UserName = user.UserName,
                Email = user.Email,
                Role = role.Name,
                Token = token
            };
        }

        public async Task<LoginResponse> LoginAsync(LoginViewModel model)
        {
            var email = model.Email.Trim().ToLower();

            var user = (await _userRepo.FindAsync(u => u.Email.ToLower() == email))
                .FirstOrDefault()
                ?? throw new BusinessException("Invalid email or password");

            if (!BCrypt.Net.BCrypt.Verify(model.Password, user.PasswordHash))
                throw new BusinessException("Invalid email or password");

            var userRoles = await _userRoleRepo.FindAsync(ur => ur.UserId == user.Id);
            var roleIds = userRoles.Select(r => r.RoleId).Distinct().ToList();

            var roles = new List<string>();

            foreach (var roleId in roleIds)
            {
                var role = await _roleRepo.GetByIdAsync(roleId);
                if (role != null) roles.Add(role.Name);
            }

            if (!roles.Any())
                roles.Add("Employee");

            var employee = (await _employeeRepo.FindAsync(e =>
                e.UserId == user.Id && !e.IsDeleted))
                .FirstOrDefault();

            var token = _jwtTokenService.GenerateToken(
                user,
                employee?.Id,
                roles
            );

            return new LoginResponse
            {
                UserId = user.Id,
                UserName = user.UserName,
                Email = user.Email,
                Roles = roles,
                EmployeeId = employee?.Id, 
                Token = token
            };
        }

    }
}
