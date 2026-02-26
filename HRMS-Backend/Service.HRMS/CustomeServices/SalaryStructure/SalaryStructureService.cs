using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;

using SalaryEntity = Domain.HRMS.Models.SalaryStructure;

namespace Service.HRMS.CustomeServices.Payroll
{
    public class SalaryStructureService : ISalaryStructureService
    {
        private readonly IRepository<SalaryEntity> _repo;

        public SalaryStructureService(IRepository<SalaryEntity> repo)
        {
            _repo = repo;
        }

        public async Task CreateAsync(SalaryStructureViewModel model)
        {
            var active = await _repo.FindAsync(s =>
                s.EmployeeId == model.EmployeeId &&
                s.EffectiveTo == null);

            if (active.Any())
                throw new BusinessException("Active salary structure already exists");

            var entity = new SalaryEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                BasicSalary = model.BasicSalary,
                HRA = model.HRA,
                Allowances = model.Allowances,
                Deductions = model.Deductions,
                EffectiveFrom = model.EffectiveFrom.Date,
                EffectiveTo = null
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();
        }

        public async Task<SalaryStructureResponse?> GetActiveByEmployeeAsync(Guid employeeId)
        {
            var entity = (await _repo.FindAsync(s =>
                s.EmployeeId == employeeId &&
                s.EffectiveTo == null))
                .FirstOrDefault();

            return entity == null ? null : Map(entity);
        }

        public async Task<IEnumerable<SalaryStructureResponse>> GetHistoryByEmployeeAsync(Guid employeeId)
        {
            var history = await _repo.FindAsync(
                s => s.EmployeeId == employeeId);

            return history
                .OrderByDescending(s => s.EffectiveFrom)
                .Select(Map);
        }
        private static SalaryStructureResponse Map(SalaryEntity s)
        {
            return new SalaryStructureResponse
            {
                Id = s.Id,
                EmployeeId = s.EmployeeId,
                BasicSalary = s.BasicSalary,
                HRA = s.HRA,
                Allowances = s.Allowances,
                Deductions = s.Deductions,
                EffectiveFrom = s.EffectiveFrom,
                EffectiveTo = s.EffectiveTo
            };
        }
    }
}
