using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.PerformanceReview;
using EmployeeEntity = Domain.HRMS.Models.Employee;
using EmployeeKpiEntity = Domain.HRMS.Models.EmployeeKPI;
using ReviewEntity = Domain.HRMS.Models.Performance;

namespace Service.HRMS.CustomeServices.PMS
{
    public class PerformanceReviewService : IPerformanceReviewService
    {
        private readonly IRepository<ReviewEntity> _reviewRepo;
        private readonly IRepository<EmployeeEntity> _employeeRepo;
        private readonly IRepository<EmployeeKpiEntity> _employeeKpiRepo;

        public PerformanceReviewService(
            IRepository<ReviewEntity> reviewRepo,
            IRepository<EmployeeEntity> employeeRepo,
            IRepository<EmployeeKpiEntity> employeeKpiRepo)
        {
            _reviewRepo = reviewRepo;
            _employeeRepo = employeeRepo;
            _employeeKpiRepo = employeeKpiRepo;
        }
        public async Task<PerformanceReviewResponse> GenerateAsync(
            PerformanceReviewViewModel model)
        {
            if (model.EmployeeId == Guid.Empty)
                throw new BusinessException("EmployeeId is required");

            if (model.Year < 2000 || model.Year > 2100)
                throw new BusinessException("Invalid year");

            if (model.Month < 1 || model.Month > 12)
                throw new BusinessException("Invalid month");

            var employee = await _employeeRepo.GetByIdAsync(model.EmployeeId)
                ?? throw new BusinessException("Employee not found");

            var exists = await _reviewRepo.FindAsync(r =>
                r.EmployeeId == model.EmployeeId &&
                r.Year == model.Year &&
                r.Month == model.Month);

            if (exists.Any())
                throw new BusinessException(
                    "Performance review already generated for this month");

            var kpis = await _employeeKpiRepo.FindAsync(k =>
                k.EmployeeId == model.EmployeeId &&
                k.Year == model.Year &&
                k.Month == model.Month &&
                k.Status == EmployeeKPIStatus.Finalized
            );

            if (!kpis.Any())
                throw new BusinessException(
                    "No finalized KPI records found for this employee");

            var totalScore = kpis.Sum(k => k.Score);

            var review = new ReviewEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                Year = model.Year,
                Month = model.Month,
                TotalScore = totalScore,
                Status = PerformanceReviewStatus.Draft,
                Rating = null,      
                Remarks = null,
                CreatedAt = DateTime.UtcNow
            };

            await _reviewRepo.AddAsync(review);
            await _reviewRepo.SaveChangesAsync();

            return Map(review, employee);
        }
        public async Task<PerformanceReviewResponse> GetAsync(
            Guid employeeId,
            int year,
            int month)
        {
            var review = (await _reviewRepo.FindAsync(r =>
                r.EmployeeId == employeeId &&
                r.Year == year &&
                r.Month == month))
                .FirstOrDefault()
                ?? throw new BusinessException("Performance review not found");

            var employee = await _employeeRepo.GetByIdAsync(employeeId)
                ?? throw new BusinessException("Employee not found");

            return Map(review, employee);
        }
        public async Task<IEnumerable<PerformanceReviewResponse>> GetAllAsync(
            Guid? employeeId,
            int? year,
            int? month,
            PerformanceReviewStatus? status)
        {
            var list = await _reviewRepo.FindAsync(r =>
                (!employeeId.HasValue || r.EmployeeId == employeeId) &&
                (!year.HasValue || r.Year == year) &&
                (!month.HasValue || r.Month == month) &&
                (!status.HasValue || r.Status == status)
            );

            var employees = await _employeeRepo.GetAllAsync();
            var employeeMap = employees.ToDictionary(e => e.Id);

            return list
                .OrderByDescending(r => r.Year)
                .ThenByDescending(r => r.Month)
                .Select(r => Map(
                    r,
                    employeeMap.TryGetValue(r.EmployeeId, out var emp)
                        ? emp
                        : null
                ));
        }
        public async Task FinalizeAsync(Guid reviewId, string? remarks)
        {
            var review = await _reviewRepo.GetByIdAsync(reviewId)
                ?? throw new BusinessException("Performance review not found");

            if (review.Status != PerformanceReviewStatus.Draft)
                throw new BusinessException("Performance review already finalized");

            if (string.IsNullOrWhiteSpace(remarks))
                throw new BusinessException("Remarks are required to finalize the review");

            review.Status = PerformanceReviewStatus.Finalized; 
            review.Remarks = remarks;

            _reviewRepo.Update(review);
            await _reviewRepo.SaveChangesAsync();
        }

        private static PerformanceReviewResponse Map(
            ReviewEntity r,
            EmployeeEntity? employee)
        {
            return new PerformanceReviewResponse
            {
                Id = r.Id,
                EmployeeId = r.EmployeeId,
                EmployeeName = employee == null
                    ? "Unknown"
                    : $"{employee.FirstName} {employee.LastName}",
                Year = r.Year,
                Month = r.Month,
                TotalScore = r.TotalScore,
                Status = r.Status,
                Rating = r.Rating,      
                Remarks = r.Remarks,
                CreatedAt = r.CreatedAt
            };
        }
    }
}
