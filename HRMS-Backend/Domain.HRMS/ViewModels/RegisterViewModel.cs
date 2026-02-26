using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class RegisterViewModel
    {
        [Required]
        [MinLength(3)]
        public string UserName { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        [MinLength(6)]
        public string Password { get; set; }

        // Optional: default role if not sent
        public string? Role { get; set; } = "Employee";
    }
    public class AuthResponse
    {
        public Guid UserId { get; set; }
        public string UserName { get; set; }
        public string Email { get; set; }
        public string Role { get; set; }
        public string Token { get; set; }
    }
}