namespace Domain.HRMS.Entities
{
    public class UserProfile : BaseEntity
    {
        public Guid UserId { get; set; }

        public string FirstName { get; set; } = null!;
        public string Email { get; set; } = null!;

        public string? GitHubLink { get; set; }
        public string? LinkedInLink { get; set; }
        public string? AvatarUrl { get; set; }
    }
}