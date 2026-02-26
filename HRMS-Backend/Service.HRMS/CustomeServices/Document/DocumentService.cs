using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Document;
using Service.HRMS.Helpers;

using DocumentEntity = Domain.HRMS.Models.Document;

namespace Service.HRMS.CustomeServices.Documents
{
    public class DocumentService : IDocumentService
    {
        private readonly IRepository<DocumentEntity> _repo;
        private readonly IAuditLogHelper _auditLogHelper;

        public DocumentService(
            IRepository<DocumentEntity> repo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _auditLogHelper = auditLogHelper;
        }
        public async Task<DocumentResponse> CreateAsync(DocumentsViewModels model)
        {
            if (model.File == null || model.File.Length == 0)
                throw new BusinessException("File is required");

            if (string.IsNullOrWhiteSpace(model.DocumentType))
                throw new BusinessException("Document type is required");

            if (!Enum.TryParse<Domain.HRMS.Enums.DocumentType>(
                    model.DocumentType.Trim(),
                    ignoreCase: true,
                    out var documentType))
            {
                throw new BusinessException($"Invalid document type: {model.DocumentType}");
            }

            var uploadsFolder = Path.Combine(
                Directory.GetCurrentDirectory(),
                "Uploads",
                "Documents"
            );

            Directory.CreateDirectory(uploadsFolder);

            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(model.File.FileName)}";
            var filePath = Path.Combine(uploadsFolder, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await model.File.CopyToAsync(stream);
            }

            var entity = new DocumentEntity
            {
                Id = Guid.NewGuid(),
                FileName = model.File.FileName,
                FilePath = fileName,
                DocumentType = documentType,
                Remarks = model.Remarks?.Trim(),
                UploadedOn = DateTime.UtcNow
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "UPLOAD",
                module: "Document",
                description: $"Document uploaded. DocumentId={entity.Id}, FileName={entity.FileName}"
            );

            return Map(entity);
        }

        public async Task<IEnumerable<DocumentResponse>> GetAllAsync()
        {
            var docs = await _repo.GetAllAsync();
            return docs.Select(Map);
        }

        public async Task<DocumentResponse> GetByIdAsync(Guid id)
        {
            var doc = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("Document not found");

            return Map(doc);
        }

        public async Task DeleteAsync(Guid id)
        {
            var doc = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("Document not found");

            _repo.Remove(doc);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "DELETE",
                module: "Document",
                description: $"Document deleted. DocumentId={doc.Id}, FileName={doc.FileName}, Path={doc.FilePath}"
            );
        }

        private static DocumentResponse Map(DocumentEntity d)
        {
            return new DocumentResponse
            {
                Id = d.Id,
                FileName = d.FileName,
                FilePath = d.FilePath,
                DocumentType = d.DocumentType.ToString(),
                Remarks = d.Remarks,
                UploadedOn = d.UploadedOn
            };
        }
    }
}