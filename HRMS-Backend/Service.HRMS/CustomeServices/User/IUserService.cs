using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.UserService
{
    public interface IUserService
    {
        Task<UserResponse> CreateAsync(UserViewModel model);
        Task<IEnumerable<UserResponse>> GetAllAsync();
        Task<UserResponse?> GetByIdAsync(Guid id);
        Task DeleteAsync (Guid id);
    }
}
