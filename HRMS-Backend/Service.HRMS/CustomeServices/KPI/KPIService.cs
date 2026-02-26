using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;

using KPIEntity = Domain.HRMS.Models.KPI;

namespace Service.HRMS.CustomeServices.PMS
{
    public class KPIService : IKPIService
    {
        private readonly IRepository<KPIEntity> _repo;
        public KPIService(IRepository<KPIEntity> repo)
        {
            _repo = repo;
        }
        public async Task<KPIResponse> CreateAsync(KPIViewModel model)
        {
            var name = model.Name.Trim();

            var exists = await _repo.FindAsync(k => k.Name.ToLower() == name.ToLower());
            if (exists.Any())
                throw new BusinessException("KPI already exists");

            var entity = new KPIEntity
            {
                Id = Guid.NewGuid(),
                Name = name,
                Description = model.Description?.Trim(),
                Weightage = model.Weightage,
                IsActive = true
            };
            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            return Map(entity);
        }
        public async Task<IEnumerable<KPIResponse>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(Map);
        }
        public async Task<KPIResponse> GetByIdAsync(Guid id)
        {
            var entity = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("KPI not found");

            return Map(entity);
        }
        public async Task DisableAsync(Guid id)
        {
            var entity = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("KPI not found");

            entity.IsActive = false;
            _repo.Update(entity);
            await _repo.SaveChangesAsync();
        }
        private static KPIResponse Map(KPIEntity k)
        {
            return new KPIResponse
            {
                Id = k.Id,
                Name = k.Name,
                Description = k.Description,
                Weightage = k.Weightage,
                IsActive = k.IsActive
            };
        }
    }
}