namespace Domain.HRMS.Models
{
    public class Shift : BaseEntity
    {
        public string Name { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public bool IsNightShift { get; set; }
        public bool IsDeleted { get; set; }
        public bool IsActive { get; set; }

    }
}
