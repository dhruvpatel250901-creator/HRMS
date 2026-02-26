using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class GeneratePayrollViewModel
    {
        public Guid? EmployeeId { get; set; }

        [Required]
        public int Year { get; set; }

        [Required]
        [Range(1, 12)]
        public int Month { get; set; }
    }
        public class PayrollListViewModel
        {
            public Guid EmployeeId { get; set; }
            public string EmployeeName { get; set; }

            public int Year { get; set; }
            public int Month { get; set; }

            public int PaidDays { get; set; }
            public int LeaveWithoutPay { get; set; }

            public decimal NetSalary { get; set; }

            public string Status { get; set; }
            public bool IsFrozen { get; set; }
        }
    }

