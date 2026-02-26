
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class SalaryStructureViewModel
    {
        [Required]
        public Guid Id { get; set; }

        [Required]
        public Guid EmployeeId { get; set; }

        [Range (0 , double.MaxValue)]
        public decimal BasicSalary { get; set; }

        [Range (0 , double.MaxValue)]
        public decimal HRA { get; set; }

        [Range(0, double.MaxValue)]
        public decimal Allowances { get; set; }

        [Range (0, double.MaxValue)]    
        public decimal Deductions { get; set; }

        [Required]
        public DateTime EffectiveFrom { get; set; }

    }

        public class SalaryStructureResponse
        {
            public Guid Id { get; set; }
            public Guid EmployeeId { get; set; }

            public decimal BasicSalary { get; set; }
            public decimal HRA { get; set; }
            public decimal Allowances { get; set; }
            public decimal Deductions { get; set; }

            public DateTime EffectiveFrom { get; set; }
            public DateTime? EffectiveTo { get; set; }
        }
}
