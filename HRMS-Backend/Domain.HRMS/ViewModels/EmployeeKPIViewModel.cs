using Domain.HRMS.Enums;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class EmployeeKPIViewModel
    {
        [Required]
        public Guid EmployeeId { get; set; }

        [Required]
        public Guid KPIId { get; set; }

        [Range(2000, 2100)]
        public int Year { get; set; }

        [Range(1, 12)]
        public int Month { get; set; }

        [Range(0, 999999)]
        public decimal TargetValue { get; set; }
    }

    public class UpdateEmployeeKPIViewModel
    {
        [Range(0, 999999)]
        public decimal AchievedValue { get; set; }
    }

    public class EmployeeKPIResponse
    {
        public Guid Id { get; set; }

        public Guid EmployeeId { get; set; }
        public Guid KPIId { get; set; }

        public string EmployeeName { get; set; }

        public string KPIName { get; set; }
        public int KPIWeightage { get; set; }

        public int Year { get; set; }
        public int Month { get; set; }

        public decimal TargetValue { get; set; }
        public decimal AchievedValue { get; set; }
        public decimal Score { get; set; }

        public EmployeeKPIStatus Status { get; set; }
    }
    public class FinalizeEmployeeKpiRequest
    {
        public string? Remarks { get; set; }
    }
}
