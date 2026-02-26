using Domain.HRMS.Entities;
using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;

namespace Service.HRMS.CustomeServices.ProfileService
{
    public class ProfileService : IProfileService
    {
        private readonly IRepository<UserProfile> _profileRepo;
        private readonly IRepository<User> _userRepo;

        public ProfileService(
            IRepository<UserProfile> profileRepo,
            IRepository<User> userRepo)
        {
            _profileRepo = profileRepo;
            _userRepo = userRepo;
        }

        public async Task<ProfileViewModel> GetMyProfileAsync(Guid userId)
        {
            var user = await _userRepo.GetByIdAsync(userId);
            if (user == null)
                throw new BusinessException("User not found");
            
            var profiles = await _profileRepo.FindAsync(p => p.UserId == userId);
            var profile = profiles.FirstOrDefault();

            if (profile == null)
            {
                profile = new UserProfile
                {
                    Id = Guid.NewGuid(),
                    UserId = userId,
                    FirstName = user.UserName,
                    //LastName = "",
                    Email = user.Email
                };

                await _profileRepo.AddAsync(profile);
                await _profileRepo.SaveChangesAsync();
            }

            return new ProfileViewModel
            {
                UserId = userId,
                FirstName = profile.FirstName,
                //LastName = profile.LastName,
                Email = profile.Email,
                GitHubLink = profile.GitHubLink,
                LinkedInLink = profile.LinkedInLink,
                AvatarUrl = profile.AvatarUrl
            };
        }

        public async Task UpdateProfileAsync(ProfileViewModel model)
        {
            var profiles = await _profileRepo.FindAsync(p => p.UserId == model.UserId);
            var profile = profiles.FirstOrDefault();

            if (profile == null)
                throw new BusinessException("Profile not found");

            profile.FirstName = model.FirstName;
            //profile.LastName = model.LastName;
            profile.Email = model.Email;
            profile.GitHubLink = model.GitHubLink;
            profile.LinkedInLink = model.LinkedInLink;
            profile.AvatarUrl = model.AvatarUrl;

            _profileRepo.Update(profile);
            await _profileRepo.SaveChangesAsync();
        }
    }
}
