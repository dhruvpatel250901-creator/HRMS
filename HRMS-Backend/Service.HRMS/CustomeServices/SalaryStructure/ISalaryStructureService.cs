using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.Payroll
{
    public interface ISalaryStructureService
    {
        Task CreateAsync(SalaryStructureViewModel model);
        Task<SalaryStructureResponse?> GetActiveByEmployeeAsync(Guid employeeId);
        Task<IEnumerable<SalaryStructureResponse>> GetHistoryByEmployeeAsync(Guid employeeId);

    }
}
