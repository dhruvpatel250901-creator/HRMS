using Domain.HRMS.Enums;
using System;

namespace Domain.HRMS.Models
{
    public class Employee : BaseEntity
    {
        public Guid UserId { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }

        public string WorkEmail { get; set; }
        public string PhoneNumber { get; set; }

        public Guid DesignationId { get; set; }
        public Guid DepartmentId { get; set; }

        public Guid? ManagerId { get; set; }   

        public DateTime DateOfJoining { get; set; }

        public EmploymentStatus EmploymentStatus { get; set; }
        public bool IsDeleted { get; set; } = false;    
    }
}
