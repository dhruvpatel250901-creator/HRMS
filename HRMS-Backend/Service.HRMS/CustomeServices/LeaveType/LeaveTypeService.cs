using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.LeaveType;
using Service.HRMS.Helpers;

using LeaveTypeEntity = Domain.HRMS.Models.LeaveType;

namespace Service.HRMS.CustomeServices.Leave
{
    public class LeaveTypeService : ILeaveTypeService
    {
        private readonly IRepository<LeaveTypeEntity> _leaveTypeRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public LeaveTypeService(
            IRepository<LeaveTypeEntity> leaveTypeRepo,
            IAuditLogHelper auditLogHelper)
        {
            _leaveTypeRepo = leaveTypeRepo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<LeaveTypeResponse> CreateAsync(LeaveTypeViewModel model)
        {
            var name = model.Name.Trim();

            var existing = await _leaveTypeRepo.FindAsync(
                l => l.Name.ToLower() == name.ToLower());

            if (existing.Any())
                throw new BusinessException("Leave type already exists");

            ValidateCarryForward(model);

            var entity = new LeaveTypeEntity
            {
                Id = Guid.NewGuid(),
                Name = name,
                Description = model.Description,
                MaxDaysPerYear = model.MaxDaysPerYear,
                IsPaid = model.IsPaid,
                IsCarryForward = model.IsCarryForward,
                MaxCarryForwardDays = model.IsCarryForward
                    ? model.MaxCarryForwardDays
                    : null
            };

            await _leaveTypeRepo.AddAsync(entity);
            await _leaveTypeRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CREATE",
                module: "LeaveType",
                description:
                    $"LeaveType created. Id={entity.Id}, Name={entity.Name}, " +
                    $"MaxDaysPerYear={entity.MaxDaysPerYear}, IsPaid={entity.IsPaid}, " +
                    $"IsCarryForward={entity.IsCarryForward}, MaxCarryForwardDays={entity.MaxCarryForwardDays}"
            );

            return Map(entity);
        }

        public async Task<IEnumerable<LeaveTypeResponse>> GetAllAsync()
        {
            var types = await _leaveTypeRepo.GetAllAsync();
            return types.Select(Map);
        }

        public async Task<LeaveTypeResponse> GetByIdAsync(Guid id)
        {
            var entity = await _leaveTypeRepo.GetByIdAsync(id)
                ?? throw new BusinessException("Leave type not found");

            return Map(entity);
        }

        public async Task UpdateAsync(Guid id, LeaveTypeViewModel model)
        {
            var entity = await _leaveTypeRepo.GetByIdAsync(id)
                ?? throw new BusinessException("Leave type not found");

            ValidateCarryForward(model);

            var oldSnapshot =
                $"OldName={entity.Name}, OldMaxDays={entity.MaxDaysPerYear}, " +
                $"OldPaid={entity.IsPaid}, OldCarryForward={entity.IsCarryForward}, " +
                $"OldMaxCarry={entity.MaxCarryForwardDays}";

            entity.Name = model.Name.Trim();
            entity.Description = model.Description;
            entity.MaxDaysPerYear = model.MaxDaysPerYear;
            entity.IsPaid = model.IsPaid;
            entity.IsCarryForward = model.IsCarryForward;
            entity.MaxCarryForwardDays = model.IsCarryForward
                ? model.MaxCarryForwardDays
                : null;

            _leaveTypeRepo.Update(entity);
            await _leaveTypeRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "UPDATE",
                module: "LeaveType",
                description:
                    $"LeaveType updated. Id={entity.Id}. {oldSnapshot} → " +
                    $"NewName={entity.Name}, NewMaxDays={entity.MaxDaysPerYear}, " +
                    $"NewPaid={entity.IsPaid}, NewCarryForward={entity.IsCarryForward}, " +
                    $"NewMaxCarry={entity.MaxCarryForwardDays}"
            );
        }

        public async Task DeleteAsync(Guid id)
        {
            var entity = await _leaveTypeRepo.GetByIdAsync(id)
                ?? throw new BusinessException("Leave type not found");

            _leaveTypeRepo.Remove(entity);
            await _leaveTypeRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "DELETE",
                module: "LeaveType",
                description:
                    $"LeaveType deleted. Id={entity.Id}, Name={entity.Name}"
            );
        }

        private static void ValidateCarryForward(LeaveTypeViewModel model)
        {
            if (model.IsCarryForward && model.MaxCarryForwardDays == null)
                throw new BusinessException(
                    "MaxCarryForwardDays is required when carry forward is enabled");

            if (model.MaxCarryForwardDays.HasValue &&
                model.MaxCarryForwardDays > model.MaxDaysPerYear)
                throw new BusinessException(
                    "MaxCarryForwardDays cannot exceed MaxDaysPerYear");
        }

        private static LeaveTypeResponse Map(LeaveTypeEntity l)
        {
            return new LeaveTypeResponse
            {
                Id = l.Id,
                Name = l.Name,
                Description = l.Description,
                MaxDaysPerYear = l.MaxDaysPerYear,
                IsPaid = l.IsPaid,
                IsCarryForward = l.IsCarryForward,
                MaxCarryForwardDays = l.MaxCarryForwardDays
            };
        }
    }
}
