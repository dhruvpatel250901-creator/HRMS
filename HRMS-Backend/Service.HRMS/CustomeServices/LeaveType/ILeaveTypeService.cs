using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.LeaveType
{
    public interface ILeaveTypeService
    {
        Task<LeaveTypeResponse> CreateAsync(LeaveTypeViewModel model);
        Task<IEnumerable<LeaveTypeResponse>> GetAllAsync();
        Task<LeaveTypeResponse> GetByIdAsync(Guid id);
        Task UpdateAsync(Guid Id,  LeaveTypeViewModel model);
        Task DeleteAsync(Guid Id);
    }
}
