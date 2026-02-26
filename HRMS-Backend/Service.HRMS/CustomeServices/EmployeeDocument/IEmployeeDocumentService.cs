using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Documents
{
    public interface IEmployeeDocumentService
    {
        Task AssignAsync(EmployeeDocumentViewModel model);
        Task VerifyAsync(Guid employeeDocumentId);
        Task<IEnumerable<EmployeeDocumentResponse>> GetByEmployeeAsync(Guid employeeId);
    }
}