using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Onboarding;
using Service.HRMS.CustomeServices.OnboardingTask;
using Service.HRMS.Helpers;
using OndoardingEntity = Domain.HRMS.Models.Onboarding;
using TaskEntity = Domain.HRMS.Models.OnboardingTask;

namespace Service.HRMS.CustomeServices.OnboardingService
{
    public class OnboardingTaskService : IOnboardingTaskService
    {
        private readonly IRepository<TaskEntity> _repo;
        private readonly IAuditLogHelper _auditLogHelper;
        //private readonly IOnboardingService _onboardingService;
        private readonly IRepository<OndoardingEntity> _onboardingService;

        public OnboardingTaskService(
            IRepository<TaskEntity> repo,
            IAuditLogHelper auditLogHelper,
            IRepository<OndoardingEntity> onboardingService)
        {
            _repo = repo;
            _auditLogHelper = auditLogHelper;
            _onboardingService = onboardingService;
        }


        public async Task<OnboardingTaskResponse> AddTaskAsync(OnboardingTaskViewModel model)
        {
            if (model.OnboardingId == Guid.Empty)
                throw new BusinessException("OnboardingId is required");

            if (string.IsNullOrWhiteSpace(model.TaskName))
                throw new BusinessException("TaskName is required");

            var task = new TaskEntity
            {
                Id = Guid.NewGuid(),
                OnboardingId = model.OnboardingId,
                TaskName = model.TaskName.Trim(),
                Status = OnboardingTaskStatus.Pending
            };

            await _repo.AddAsync(task);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "ADD_TASK",
                module: "Onboarding/Task",
                description: $"Onboarding task added. TaskId={task.Id}, OnboardingId={task.OnboardingId}, TaskName={task.TaskName}"
            );

            return Map(task);
        }

        public async Task<IEnumerable<OnboardingTaskResponse>> GetTasksAsync(Guid onboardingId)
        {
            var tasks = await _repo.FindAsync(t => t.OnboardingId == onboardingId);
            return tasks.Select(Map);
        }

        public async Task CompleteTaskAsync(Guid taskId)
        {
            var task = await _repo.GetByIdAsync(taskId)
                ?? throw new BusinessException("Task not found");

            if (task.Status == OnboardingTaskStatus.Completed)
                throw new BusinessException("Task already completed");

            task.Status = OnboardingTaskStatus.Completed;
            task.CompletedOn = DateTime.UtcNow;

            _repo.Update(task);
            await _repo.SaveChangesAsync();

            var allTasks = await _repo.FindAsync(t => t.OnboardingId == task.OnboardingId);

            if (allTasks.All(t => t.Status == OnboardingTaskStatus.Completed))
            {
                var onboarding = await _onboardingService.GetByIdAsync(task.OnboardingId);

                if (onboarding != null && onboarding.Status != OnboardingStatus.Completed)
                {
                    onboarding.Status = OnboardingStatus.Completed;
                    onboarding.CompletedDate = DateTime.UtcNow;

                    _onboardingService.Update(onboarding);
                    await _onboardingService.SaveChangesAsync();
                }
            }

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "COMPLETE_TASK",
                module: "Onboarding/Task",
                description: $"Task completed. TaskId={task.Id}, OnboardingId={task.OnboardingId}"
            );
        }

        public async Task CreateDefaultTasksAsync(Guid onboardingId)
        {
            var exists = await _repo.FindAsync(t => t.OnboardingId == onboardingId);
            if (exists.Any()) return;

            var tasks = new List<TaskEntity>
            {
                new TaskEntity
                {
                    Id = Guid.NewGuid(),
                    OnboardingId = onboardingId,
                    TaskName = "Submit Documents",
                    Status = OnboardingTaskStatus.Pending
                },
                new TaskEntity
                {
                    Id = Guid.NewGuid(),
                    OnboardingId = onboardingId,
                    TaskName = "Submit Aadhaar Card",
                    Status = OnboardingTaskStatus.Pending
                },
                new TaskEntity
                {
                    Id = Guid.NewGuid(),
                    OnboardingId = onboardingId,
                    TaskName = "Submit Bank Details",
                    Status = OnboardingTaskStatus.Pending
                }
            };

            foreach (var task in tasks)
            await _repo.AddAsync(task);

            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                   userId: null,
                   action: "CREATE_DEFAULT_TASKS",
                   module: "Onboarding/Task",
                   description: $"Default onboarding tasks created. OnboardingId={onboardingId}"
           );
        }


        private static OnboardingTaskResponse Map(TaskEntity t)
        {
            return new OnboardingTaskResponse
            {
                Id = t.Id,
                OnboardingId = t.OnboardingId,
                TaskName = t.TaskName,
                Status = t.Status.ToString(),
                CompletedOn = t.CompletedOn
            };
        }
    }
}
