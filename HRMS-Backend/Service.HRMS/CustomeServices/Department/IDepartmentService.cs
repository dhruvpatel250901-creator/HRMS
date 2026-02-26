using Domain.HRMS.ViewModels;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.DepartmentService
{
    public interface IDepartmentService
    {
        Task<DepartmentResponse> CreateAsync(DepartmentInsertViewModel model);
        Task<IEnumerable<DepartmentResponse>> GetAllAsync();
    }
}
