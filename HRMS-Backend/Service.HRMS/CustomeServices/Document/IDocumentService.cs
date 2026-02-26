using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Document
{
    public interface IDocumentService
    {
        Task<DocumentResponse> CreateAsync(DocumentsViewModels model);
        Task<IEnumerable<DocumentResponse>> GetAllAsync();
        Task<DocumentResponse> GetByIdAsync(Guid id);
        Task DeleteAsync(Guid id);
    }
}
