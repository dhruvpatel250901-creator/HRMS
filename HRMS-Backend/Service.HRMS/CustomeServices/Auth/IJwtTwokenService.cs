using Domain.HRMS.Models;

namespace Service.HRMS.CustomeServices.Auth
{
    public interface IJwtTokenService
    {
        public string GenerateToken(User user, Guid? employeeId, List<string> roles);
    }
}
