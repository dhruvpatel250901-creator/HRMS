using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;

using EmployeeDocumentEntity = Domain.HRMS.Models.EmployeeDocument;
using EmployeeEntity = Domain.HRMS.Models.Employee;
using DocumentEntity = Domain.HRMS.Models.Document;

namespace Service.HRMS.CustomeServices.Documents
{
    public class EmployeeDocumentService : IEmployeeDocumentService
    {
        private readonly IRepository<EmployeeDocumentEntity> _repo;
        private readonly IRepository<EmployeeEntity> _employeeRepo;
        private readonly IRepository<DocumentEntity> _documentRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public EmployeeDocumentService(
            IRepository<EmployeeDocumentEntity> repo,
            IRepository<EmployeeEntity> employeeRepo,
            IRepository<DocumentEntity> documentRepo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _employeeRepo = employeeRepo;
            _documentRepo = documentRepo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task AssignAsync(EmployeeDocumentViewModel model)
        {
            var emp = await _employeeRepo.GetByIdAsync(model.EmployeeId)
                ?? throw new BusinessException("Employee not found");

            var doc = await _documentRepo.GetByIdAsync(model.DocumentId)
                ?? throw new BusinessException("Document not found");

            var exists = await _repo.FindAsync(ed =>
                ed.EmployeeId == model.EmployeeId &&
                ed.DocumentId == model.DocumentId);

            if (exists.Any())
                throw new BusinessException("Document already assigned to employee");

            var entity = new EmployeeDocumentEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                DocumentId = model.DocumentId,
                IsVerified = false
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            var employeeName = $"{emp.FirstName} {emp.LastName}".Trim();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "ASSIGN_DOCUMENT",
                module: "EmployeeDocument",
                description: $"Document assigned. EmployeeId={emp.Id}, EmployeeName={employeeName}, DocumentId={doc.Id}, FileName={doc.FileName}"
            );
        }

        public async Task VerifyAsync(Guid employeeDocumentId)
        {
            var entity = await _repo.GetByIdAsync(employeeDocumentId)
                ?? throw new BusinessException("Employee document not found");

            if (entity.IsVerified)
                throw new BusinessException("Document already verified");

            entity.IsVerified = true;
            entity.VerifiedOn = DateTime.UtcNow;

            _repo.Update(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "VERIFY_DOCUMENT",
                module: "EmployeeDocument",
                description: $"Employee document verified. EmployeeDocumentId={entity.Id}, EmployeeId={entity.EmployeeId}, DocumentId={entity.DocumentId}"
            );
        }

        public async Task<IEnumerable<EmployeeDocumentResponse>> GetByEmployeeAsync(Guid employeeId)
        {
            var list = await _repo.FindAsync(e => e.EmployeeId == employeeId);

            return list.Select(e => new EmployeeDocumentResponse
            {
                Id = e.Id,
                EmployeeId = e.EmployeeId,
                DocumentId = e.DocumentId,
                IsVerified = e.IsVerified,
                VerifiedOn = e.VerifiedOn
            });
        }
    }
}
