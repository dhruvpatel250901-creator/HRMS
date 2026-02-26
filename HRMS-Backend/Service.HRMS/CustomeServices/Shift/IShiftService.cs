using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.Shift
{
    public interface IShiftService
    {
        Task CreateAsync(ShiftViewModel model);
        Task<IEnumerable<object>> GetAllAsync();
        Task<object> GetByIdAsync(Guid id);
        Task DeleteAsync(Guid id);
    }
}
