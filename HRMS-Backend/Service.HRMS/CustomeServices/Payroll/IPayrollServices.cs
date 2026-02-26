using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Payroll
{
    public interface IPayrollService
    {
        Task GenerateAsync(GeneratePayrollViewModel model);
        Task<object> GetPayrollAsync(Guid employeeId, int year, int month);
        Task<PayslipViewModel> GetPayslipAsync(Guid employeeId, int year, int month);
        Task FreezeAsync (Guid employeeId, int year, int month, Guid? frozenBy = null);
        Task UnfreezeAsync (Guid employeeId, int year, int month);
        Task<IEnumerable<PayrollListViewModel>> GetGeneratedPayrollsAsync();
        Task<byte[]> GetPayslipPdfAsync(Guid employeeId, int year, int month);
    }
}
