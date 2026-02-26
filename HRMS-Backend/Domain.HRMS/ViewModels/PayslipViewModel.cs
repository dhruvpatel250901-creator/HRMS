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

        public int PaidDays { get; set; }
        public int LeaveWithoutPay { get; set; }

        public decimal BasicSalary { get; set; }
        public decimal HRA { get; set; }
        public decimal Allowances { get; set; }
        public decimal OvertimePay { get; set; }

        public decimal Deductions { get; set; }

        public decimal NetSalary { get; set; }
        
        public decimal GrossSalary => BasicSalary + HRA + Allowances + OvertimePay;
    }
}