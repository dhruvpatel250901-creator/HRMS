using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.EmployeeService
{
    public interface IEmployeeService
    {
        Task<EmployeeResponse> CreateAsync(EmployeeViewModel model);
        Task<IEnumerable<EmployeeResponse>> GetAllAsync();
        Task<EmployeeResponse?> GetByIdAsync(Guid id);
        Task DeleteAsync(Guid id);
    }
}
