using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.GenericService
{
    public interface IGenericService<TResponse>
    {
        Task<IEnumerable<TResponse>> GetAllAsync();
        Task<TResponse?> GetByIdAsync(Guid id);
    }
}
