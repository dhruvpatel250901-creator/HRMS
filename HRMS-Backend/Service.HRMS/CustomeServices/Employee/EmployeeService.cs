using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;

namespace Service.HRMS.CustomeServices.EmployeeService
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IRepository<Employee> _repository;
        private readonly IAuditLogHelper _auditLogHelper;
        public EmployeeService(
            IRepository<Employee> repository,
            IAuditLogHelper auditLogHelper)
        {
            _repository = repository;
            _auditLogHelper = auditLogHelper;
        }
        public async Task<EmployeeResponse> CreateAsync(EmployeeViewModel model)
        {
            if (model.ManagerId.HasValue && model.ManagerId == model.UserId)
                throw new BusinessException("Employee cannot be their own manager");

            var email = model.WorkEmail.Trim().ToLower();
            var phone = model.PhoneNumber.Trim();

            if ((await _repository.FindAsync(e => e.UserId == model.UserId)).Any())
                throw new BusinessException("Employee already exists for this user");

            if ((await _repository.FindAsync(e => e.WorkEmail.ToLower() == email)).Any())
                throw new BusinessException("Work email already exists");

            if ((await _repository.FindAsync(e => e.PhoneNumber == phone)).Any())
                throw new BusinessException("Phone number already exists");

            var employee = new Employee
            {
                Id = Guid.NewGuid(),
                UserId = model.UserId,
                FirstName = model.FirstName.Trim(),
                LastName = model.LastName.Trim(),
                WorkEmail = email,
                PhoneNumber = phone,
                DepartmentId = model.DepartmentId,
                DesignationId = model.DesignationId,
                ManagerId = model.ManagerId,
                DateOfJoining = DateTime.UtcNow,
                EmploymentStatus = EmploymentStatus.Active
            };
            await _repository.AddAsync(employee);
            await _repository.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: model.UserId,
                action: "CREATE",
                module: "Employee",
                description: $"Employee created. EmployeeId={employee.Id}, UserId={employee.UserId}, Name={employee.FirstName} {employee.LastName}, Email={employee.WorkEmail}, Phone={employee.PhoneNumber}"
            );
            return Map(employee);
        }
        public async Task<IEnumerable<EmployeeResponse>> GetAllAsync()
        {
            //var employees = await _repository.GetAllAsync();
            var employees = await _repository.FindAsync(e => !e.IsDeleted); 
            return employees.Select(Map);
        }
        public async Task<EmployeeResponse?> GetByIdAsync(Guid id)
        {
            var employee = await _repository.GetByIdAsync(id);
            return employee == null ? null : Map(employee);
        }
        private static EmployeeResponse Map(Employee e)
        {
            return new EmployeeResponse
            {
                Id = e.Id,
                FullName = $"{e.FirstName} {e.LastName}",
                WorkEmail = e.WorkEmail,
                PhoneNumber = e.PhoneNumber,
                EmploymentStatus = e.EmploymentStatus.ToString()
            };
        }

        public async Task DeleteAsync(Guid id)
        {
            var employee = await _repository.GetByIdAsync(id)
                ?? throw new BusinessException("Employee not found");
            //_repository.Remove(employee);
            employee.IsDeleted = true;
            employee.EmploymentStatus = EmploymentStatus.Inactive;

            await _repository.SaveChangesAsync();
            await _auditLogHelper.LogAsync(
                userId: employee.UserId,
                action: "DELETE",
                module: "Employee",
                description: $"Employee deleted. EmployeeId={employee.Id}, UserId={employee.UserId}, Name={employee.FirstName} {employee.LastName}, Email={employee.WorkEmail}, Phone={employee.PhoneNumber}"
            );
        }
    }
}