using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Microsoft.EntityFrameworkCore;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Notifications;
using Service.HRMS.Helpers;
using EmployeeEntity = Domain.HRMS.Models.Employee;
using EmployeeKPIEntity = Domain.HRMS.Models.EmployeeKPI;
using KPIEntity = Domain.HRMS.Models.KPI;

namespace Service.HRMS.CustomeServices.PMS
{
    public class EmployeeKPIService : IEmployeeKPIService
    {
        private readonly IRepository<EmployeeKPIEntity> _repo;
        private readonly IRepository<EmployeeEntity> _employeeRepo;
        private readonly IRepository<KPIEntity> _kpiRepo;
        private readonly INotificationsService _notificationsService;
        private readonly IAuditLogHelper _auditLogHelper;

        public EmployeeKPIService(
            IRepository<EmployeeKPIEntity> repo,
            IRepository<EmployeeEntity> employeeRepo,
            IRepository<KPIEntity> kpiRepo,
            INotificationsService notificationsService,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _employeeRepo = employeeRepo;
            _kpiRepo = kpiRepo;
            _notificationsService = notificationsService;
            _auditLogHelper = auditLogHelper;
        }
        public async Task<EmployeeKPIResponse> AssignAsync(EmployeeKPIViewModel model)
        {
            if (model.EmployeeId == Guid.Empty)
                throw new BusinessException("Employee is required");

            if (model.KPIId == Guid.Empty)
                throw new BusinessException("KPI is required");

            if (model.Year < 2000 || model.Year > 2100)
                throw new BusinessException("Invalid year");

            if (model.Month < 1 || model.Month > 12)
                throw new BusinessException("Invalid month");

            var exists = await _repo.FindAsync(x =>
                x.EmployeeId == model.EmployeeId &&
                x.KPIId == model.KPIId &&
                x.Year == model.Year &&
                x.Month == model.Month &&
                !x.IsDeleted
            );

            if (exists.Any())
            {
                throw new BusinessException(
                    "KPI already assigned for this employee for selected month"
                );
            }

            var entity = new EmployeeKPIEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                KPIId = model.KPIId,
                Year = model.Year,
                Month = model.Month,
                TargetValue = model.TargetValue,
                AchievedValue = 0,
                Score = 0,
                Status = EmployeeKPIStatus.Draft,
                IsDeleted = false
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            var employee = await _employeeRepo.GetByIdAsync(model.EmployeeId);
            var kpi = await _kpiRepo.GetByIdAsync(model.KPIId);

            if (employee != null && kpi != null)
            {
                await _notificationsService.CreateAsync(new NotificationViewModel
                {
                    EmployeeId = employee.Id,
                    Title = "New KPI Assigned",
                    Message = $"You have been assigned KPI \"{kpi.Name}\" for {model.Month}/{model.Year}. ALL THE BEST :-) ",
                });
            }

            await _auditLogHelper.LogAsync(
                userId: employee.Id,
                action: "ASSIGN",
                module: "Employee KPI",
                description:
                    $"KPI '{kpi.Name}' assigned for {model.Month}/{model.Year}. Target={model.TargetValue}"
            );

            return new EmployeeKPIResponse
            {
                Id = entity.Id,
                EmployeeId = entity.EmployeeId,
                KPIId = entity.KPIId,
                Year = entity.Year,
                Month = entity.Month,
                TargetValue = entity.TargetValue,
                AchievedValue = entity.AchievedValue,
                Score = entity.Score,
                Status = entity.Status
            };
        }
        public async Task<IEnumerable<EmployeeKPIResponse>> GetByEmployeeAsync(Guid employeeId,int year,int month)
        {
            var list = await _repo.FindAsync(
                x => x.EmployeeId == employeeId &&
                     x.Year == year &&
                     x.Month == month,
                include: q => q
                    .Include(x => x.Employee)
                    .Include(x => x.KPI)
            );

            return list.Select(x => new EmployeeKPIResponse
            {
                Id = x.Id,
                EmployeeId = x.EmployeeId,
                KPIId = x.KPIId,
                EmployeeName = x.Employee.FirstName + " " + x.Employee.LastName,
                KPIName = x.KPI.Name,
                KPIWeightage = x.KPI.Weightage,
                Year = x.Year,
                Month = x.Month,
                TargetValue = x.TargetValue,
                AchievedValue = x.AchievedValue,
                Score = x.Score,
                Status = x.Status
            });
        }
        public async Task<IEnumerable<EmployeeKPIResponse>> GetAllAsync(Guid? employeeId,int? year,int? month)
        {
            var list = await _repo.FindAsync(
                x =>
                    (!employeeId.HasValue || x.EmployeeId == employeeId) &&
                    (!year.HasValue || x.Year == year) &&
                    (!month.HasValue || x.Month == month),
                include: q => q
                    .Include(x => x.Employee)
                    .Include(x => x.KPI)
            );

            return list.Select(x => new EmployeeKPIResponse
            {
                Id = x.Id,
                EmployeeId = x.EmployeeId,
                KPIId = x.KPIId,
                EmployeeName = x.Employee.FirstName + " " + x.Employee.LastName,
                KPIName = x.KPI.Name,
                KPIWeightage = x.KPI.Weightage,
                Year = x.Year,
                Month = x.Month,
                TargetValue = x.TargetValue,
                AchievedValue = x.AchievedValue,
                Score = x.Score,
                Status = x.Status
            });
        }
        public async Task UpdateAchievedAsync(Guid employeeKpiId,UpdateEmployeeKPIViewModel model)
        {
            var entity = await _repo.GetByIdAsync(employeeKpiId)
                ?? throw new BusinessException("Employee KPI not found");

            if (entity.Status != EmployeeKPIStatus.Draft)
                throw new BusinessException("Finalized KPI cannot be updated");

            entity.AchievedValue = model.AchievedValue;

            if (entity.TargetValue <= 0)
            {
                entity.Score = 0;
            }
            else
            {
                var percent = (entity.AchievedValue / entity.TargetValue) * 100;
                entity.Score = percent > 100 ? 100 : percent;
            }

            _repo.Update(entity);
            await _repo.SaveChangesAsync();
        }
        public async Task FinalizeAsync(Guid employeeKpiId, string? remarks)
        {
            var entity = await _repo.GetByIdAsync(employeeKpiId)
                ?? throw new BusinessException("Employee KPI not found");

            if (entity.Status != EmployeeKPIStatus.Draft)
                throw new BusinessException("KPI already finalized");

            entity.Status = EmployeeKPIStatus.Finalized;
            entity.Remarks = remarks;

            _repo.Update(entity);
            await _repo.SaveChangesAsync();
        }

    }
}