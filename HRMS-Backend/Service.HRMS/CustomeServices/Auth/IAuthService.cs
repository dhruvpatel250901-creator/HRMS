using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Auth
{
    public interface IAuthService
    {
        Task<LoginResponse> LoginAsync(LoginViewModel model);
        Task<AuthResponse> RegisterAsync(RegisterViewModel model);
    }
}
