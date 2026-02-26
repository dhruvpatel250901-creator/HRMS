namespace Domain.HRMS.Models
{
    public class SalaryStructure : BaseEntity
    {
        public Guid EmployeeId { get; set; }  

        public decimal BasicSalary { get; set; }
        public decimal HRA { get; set; }
        public decimal Allowances { get; set; }
        public decimal Deductions { get; set; }

        public DateTime EffectiveFrom { get; set; }
        public DateTime? EffectiveTo { get; set; }

        public Employee Employee { get; set; }
    }
}
