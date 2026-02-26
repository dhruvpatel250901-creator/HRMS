using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class CreateRoleRequest
    {
        [Required(ErrorMessage = "Role name is required")]
        [StringLength(30, MinimumLength = 2, ErrorMessage = "Role name must be between 2 and 30 characters")]
        public string Name { get; set; }
    }

    public class RoleResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
    }
}
