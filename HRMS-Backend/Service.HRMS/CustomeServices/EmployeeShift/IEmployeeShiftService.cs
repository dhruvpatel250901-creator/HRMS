using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.EmployeeShift
{
    public interface IEmployeeShiftService
    {
        Task AssignAsync(EmployeeShiftViewModel model);
        Task<IEnumerable<object>> GetByEmployeeAsync(Guid employeeId);
    }
}
