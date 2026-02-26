using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Document;
using Microsoft.AspNetCore.StaticFiles;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/documents")]
    public class DocumentController : ControllerBase
    {
        private readonly IDocumentService _service;

        public DocumentController(IDocumentService service)
        {
            _service = service;
        }

        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Create([FromForm] DocumentsViewModels model)
        {
            return Ok(await _service.CreateAsync(model));
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> View(Guid id)
        {
            var doc = await _service.GetByIdAsync(id);

            var uploadsPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "Uploads",
                "Documents",
                doc.FilePath
            );

            if (!System.IO.File.Exists(uploadsPath))
                return NotFound("File not found");

            var contentType = GetContentType(uploadsPath);

            return PhysicalFile(
                uploadsPath,
                contentType,
                enableRangeProcessing: true
            );
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _service.DeleteAsync(id);
            return Ok("Document deleted");
        }
        private static string GetContentType(string path)
        {
            var provider = new FileExtensionContentTypeProvider();

            if (!provider.TryGetContentType(path, out var contentType))
            {
                contentType = "application/octet-stream";
            }

            return contentType;
        }
    }
}