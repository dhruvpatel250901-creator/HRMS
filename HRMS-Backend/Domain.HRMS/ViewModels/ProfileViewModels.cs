using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class ProfileViewModel
    {
        [Required]
        public Guid UserId { get; set; }

        [Required]
        public string FirstName { get; set; } = null!;

        [Required, EmailAddress]
        public string Email { get; set; } = null!;

        public string? GitHubLink { get; set; }
        public string? LinkedInLink { get; set; }
        public string? AvatarUrl { get; set; }

        //public string Role { get; set; } = null!;
    }
}
