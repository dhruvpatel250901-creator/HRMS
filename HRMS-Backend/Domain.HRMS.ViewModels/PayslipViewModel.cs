using System;

namespace Domain.HRMS.ViewModels
{
    public class PayslipViewModel
    {
        public string EmployeeName { get; set; }
        public string EmployeeId { get; set; }
        public int Month { get; set; }
        public int Year { get; set; }
        public DateTime GeneratedOn { get; set; }

        // Attendance
        public int PaidDays { get; set; }
        public int LeaveWithoutPay { get; set; }

        // Earnings
        public decimal BasicSalary { get; set; }
        public decimal HRA { get; set; }
        public decimal Allowances { get; set; }
        public decimal OvertimePay { get; set; }

        // Deductions
        public decimal Deductions { get; set; }

        // Net
        public decimal NetSalary { get; set; }

        // Computed
        public decimal GrossSalary => BasicSalary + HRA + Allowances + OvertimePay;
    }
}