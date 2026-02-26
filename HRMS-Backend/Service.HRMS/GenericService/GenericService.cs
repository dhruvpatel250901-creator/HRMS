using Repository.HRMS.Repositories;

namespace Service.HRMS.GenericService
{
    public abstract class GenericService<TEntity, TResponse>
        where TEntity : class
        where TResponse : class
    {
        protected readonly IRepository<TEntity> _repository;

        protected GenericService(IRepository<TEntity> repository)
        {
            _repository = repository;
        }

        protected async Task<IEnumerable<TResponse>> GetAllAsync(Func<TEntity, TResponse> map)
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(map);
        }

        protected async Task<TResponse?> GetByIdAsync(Guid id, Func<TEntity, TResponse> map)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : map(entity);
        }
    }
}
