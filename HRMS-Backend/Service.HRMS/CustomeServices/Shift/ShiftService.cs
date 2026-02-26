using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;

using ShiftEntity = Domain.HRMS.Models.Shift;

namespace Service.HRMS.CustomeServices.Shift
{
    public class ShiftService : IShiftService
    {
        private readonly IRepository<ShiftEntity> _shiftRepo;

        public ShiftService(IRepository<ShiftEntity> shiftRepo)
        {
            _shiftRepo = shiftRepo;
        }

        public async Task CreateAsync(ShiftViewModel model)
        {
            var name = model.Name?.Trim();

            if (string.IsNullOrWhiteSpace(name))
                throw new BusinessException("Shift name is required");

            if (model.EndTime <= model.StartTime)
                throw new BusinessException("Shift end time must be after start time");

            var duration = model.EndTime - model.StartTime;
            if (duration.TotalHours > 16)
                throw new BusinessException("Shift duration cannot exceed 16 hours");

            var exists = await _shiftRepo.FindAsync(
                s => !s.IsDeleted && s.Name.ToLower() == name.ToLower());

            if (exists.Any())
                throw new BusinessException("Shift with the same name already exists");

            var entity = new ShiftEntity
            {
                Id = Guid.NewGuid(),
                Name = name,
                StartTime = model.StartTime,
                EndTime = model.EndTime,
                IsNightShift = model.IsNightShift,
                IsActive = true,
                IsDeleted = false
            };

            await _shiftRepo.AddAsync(entity);
            await _shiftRepo.SaveChangesAsync();
        }

        public async Task<IEnumerable<object>> GetAllAsync()
        {
            var shifts = await _shiftRepo.FindAsync(x => !x.IsDeleted);

            return shifts.Select(s => new
            {
                s.Id,
                s.Name,
                s.StartTime,
                s.EndTime,
                s.IsNightShift
            });
        }

        public async Task<object> GetByIdAsync(Guid id)
        {
            var shift = await _shiftRepo.GetByIdAsync(id)
                ?? throw new BusinessException("Shift not found");

            if (shift.IsDeleted)
                throw new BusinessException("Shift not found");

            return new
            {
                shift.Id,
                shift.Name,
                shift.StartTime,
                shift.EndTime,
                shift.IsNightShift
            };
        }

        public async Task DeleteAsync(Guid id)
        {
            var shift = await _shiftRepo.GetByIdAsync(id)
                ?? throw new BusinessException("Shift not found");

            if (shift.IsDeleted)
                throw new BusinessException("Shift already deleted");

            shift.IsDeleted = true;
            shift.IsActive = false;

            _shiftRepo.Update(shift);
            await _shiftRepo.SaveChangesAsync();
        }
    }
}
