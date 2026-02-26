using Domain.HRMS.Enums;

namespace Domain.HRMS.Models
{
    public class Payroll : BaseEntity
    {
        public Guid EmployeeId { get; set; }
        public Guid SalaryStructureId { get; set; }

        public int Year { get; set; }
        public int Month { get; set; }

        public int TotalWorkingDays { get; set; }
        public int PaidDays { get; set; }
        public int LeaveWithoutPay { get; set; }

        public decimal OvertimeHours { get; set; }
        public decimal OvertimePay { get; set; }

        public decimal GrossSalary { get; set; }
        public decimal TotalDeductions { get; set; }
        public decimal NetSalary { get; set; }

        public PayrollStatus Status { get; set; }

        public Guid? FrozenBy { get; set; }   // nullable
        public DateTime? FrozenDate { get; set; }
        public bool IsFrozen { get; set; }

        public Employee Employee { get; set; }
        public SalaryStructure SalaryStructure { get; set; }
    }
}
