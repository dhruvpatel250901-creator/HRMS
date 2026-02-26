using Domain.HRMS.Enums;

namespace Domain.HRMS.Models
{
    public class EmployeeKPI : BaseEntity
    {
        public Guid EmployeeId { get; set; }
        public Guid KPIId { get; set; }
        public int Year { get; set; }
        public int Month { get; set; }
        public decimal TargetValue { get; set; }
        public decimal AchievedValue { get; set; }
        public decimal Score { get; set; }
        public EmployeeKPIStatus Status { get; set; }

        public string? Remarks { get; set; }

        public Employee Employee { get; set; }
        public KPI KPI { get; set; }
    }
}
