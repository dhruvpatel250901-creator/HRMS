using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class LoginViewModel
    {
        [Required]
        public string Email { get; set; } = null!;

        [Required]
        public string Password { get; set; } = null!;
    }

    public class LoginResponse
    {
        public Guid UserId { get; set; }
        public string UserName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public List<string> Roles { get; set; } = new();

        public Guid? EmployeeId { get; set; }   // ✅ ADD THIS LINE

        public string Token { get; set; } = null!;
    }
}
