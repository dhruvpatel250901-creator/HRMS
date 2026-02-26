using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.Leave
{
    public interface ILeaveRequestService
    {
        Task<LeaveRequestResponse> ApplyAsync(LeaveRequestViewModel model);

        Task<IEnumerable<LeaveRequestResponse>> GetMyAsync(Guid employeeId);
        Task<IEnumerable<LeaveRequestResponse>> GetByEmployeeAsync(Guid employeeId);
        Task<IEnumerable<LeaveRequestResponse>> GetPendingAsync();

        Task ApproveAsync(Guid requestId);
        Task RejectAsync(Guid requestId);
        Task CancelAsync(Guid requestId);
    }
}
