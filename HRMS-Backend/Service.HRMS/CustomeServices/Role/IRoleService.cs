using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.RoleService
{
    public interface IRoleService
    {
        Task CreateAsync(CreateRoleRequest model);
        Task<IEnumerable<string>> GetAllAsync();
    }
}
