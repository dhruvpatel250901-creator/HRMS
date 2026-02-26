using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class JobOpeningViewModel
    {
        [Required(ErrorMessage = "Title is required")]
        [MaxLength(100, ErrorMessage = "Title cannot exceed 100 characters")]
        public string Title { get; set; }

        [Required(ErrorMessage = "Department is required")]
        [MaxLength(50, ErrorMessage = "Department cannot exceed 50 characters")]
        public string Department { get; set; }

        [Range(1, 1000, ErrorMessage = "Vacancies must be between 1 and 1000")]
        public int Vacancies { get; set; }
    }

    public class JobOpeningResponse
    {
        public Guid Id { get; set; }
        public string Title { get; set; }
        public string Department { get; set; }
        public int Vacancies { get; set; }
        public bool IsActive { get; set; }
        public DateTime OpenDate { get; set; }
    }
}
