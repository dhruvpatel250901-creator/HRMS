using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.EmployeeShift;
using Service.HRMS.CustomeServices.Notifications;
using Service.HRMS.Helpers;
using EmployeeShiftEntity = Domain.HRMS.Models.EmployeeShift;
using ShiftEntity = Domain.HRMS.Models.Shift;

namespace Service.HRMS.CustomeServices.Shift
{
    public class EmployeeShiftService : IEmployeeShiftService
    {
        private readonly IRepository<EmployeeShiftEntity> _employeeShiftRepo;
        private readonly INotificationsService _notificationsService;
        private readonly IAuditLogHelper _auditLogHelper;
        private readonly IRepository<Employee> _employeeRepo;
        private readonly IRepository<ShiftEntity> _shiftRepo;

        public EmployeeShiftService(
            IRepository<EmployeeShiftEntity> employeeShiftRepo,
            IRepository<Employee> employeeRepo,
            IRepository<ShiftEntity> shiftRepo,
            INotificationsService notificationsService,
            IAuditLogHelper auditLogHelper)
        {
            _employeeShiftRepo = employeeShiftRepo;
            _employeeRepo = employeeRepo;
            _shiftRepo = shiftRepo;
            _notificationsService = notificationsService;
            _auditLogHelper = auditLogHelper;
        }

        public async Task AssignAsync(EmployeeShiftViewModel model)
        {
            if (model.EffectiveTo.HasValue &&
                model.EffectiveTo.Value.Date < model.EffectiveFrom.Date)
            {
                throw new BusinessException("EffectiveTo cannot be before EffectiveFrom");
            }

            var effectiveFrom = model.EffectiveFrom.Date;
            var effectiveTo = model.EffectiveTo?.Date;

            var activeShift = (await _employeeShiftRepo.FindAsync(es =>
                es.EmployeeId == model.EmployeeId &&
                es.EffectiveTo == null))
                .FirstOrDefault();

            if (activeShift != null)
            {
                activeShift.EffectiveTo = effectiveFrom.AddDays(-1);
                _employeeShiftRepo.Update(activeShift);
            }

            var entity = new EmployeeShiftEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                ShiftId = model.ShiftId,
                EffectiveFrom = effectiveFrom,
                EffectiveTo = effectiveTo
            };

            await _employeeShiftRepo.AddAsync(entity);
            await _employeeShiftRepo.SaveChangesAsync();

            var employee = await _employeeRepo.GetByIdAsync(model.EmployeeId)
                ?? throw new BusinessException("Employee not found");

            var shift = await _shiftRepo.GetByIdAsync(model.ShiftId)
                ?? throw new BusinessException("Shift not found");

            await _notificationsService.CreateAsync(new NotificationViewModel
            {
                EmployeeId = employee.Id,
                Title = "Shift Assigned",
                Message = $"You have been assigned to '{shift.Name}' shift effective from {effectiveFrom:dd MMM yyyy}."
            });

            await _auditLogHelper.LogAsync(
                userId: employee.Id,
                action: "ASSIGN",
                module: "Employee Shift",
                description:
                    $"Shift '{shift.Name}' assigned effective {effectiveFrom:dd MMM yyyy}."
            );
        }

        public async Task<IEnumerable<object>> GetByEmployeeAsync(Guid employeeId)
        {
            var shifts = await _employeeShiftRepo.FindAsync(
                es => es.EmployeeId == employeeId);

            return shifts
                .OrderByDescending(es => es.EffectiveFrom)
                .Select(es => new
                {
                    es.ShiftId,
                    es.EffectiveFrom,
                    es.EffectiveTo
                });
        }
    }
}
