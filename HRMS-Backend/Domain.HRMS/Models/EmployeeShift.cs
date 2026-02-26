namespace Domain.HRMS.Models
{
    public class EmployeeShift : BaseEntity
    {
        public Guid EmployeeId { get; set; }
        public Guid ShiftId { get; set; }

        public DateTime EffectiveFrom { get; set; }
        public DateTime? EffectiveTo { get; set; }

        public Employee Employee { get; set; }
        public Shift Shift { get; set; }
    }

}
