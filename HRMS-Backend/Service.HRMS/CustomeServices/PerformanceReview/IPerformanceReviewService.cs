using Domain.HRMS.Enums;
using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.PerformanceReview
{
    public interface IPerformanceReviewService
    {
        Task<PerformanceReviewResponse> GenerateAsync(PerformanceReviewViewModel model);
        Task<PerformanceReviewResponse> GetAsync(Guid employeeId, int year, int month);
        Task FinalizeAsync(Guid reviewId, string? remarks = null);
        Task<IEnumerable<PerformanceReviewResponse>> GetAllAsync(Guid? employeeId,int? year,int? month,PerformanceReviewStatus? status);

    }
}
