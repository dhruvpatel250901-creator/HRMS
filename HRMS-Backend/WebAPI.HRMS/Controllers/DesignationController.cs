using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Designation;
using DesignationEntity = Domain.HRMS.Models.Designation;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [Route("api/[controller]")]
    [ApiController]
    public class DesignationController : ControllerBase
    {
        private readonly IDesignationService _designationService;
        public DesignationController(
            IDesignationService designationService)
        {
            _designationService = designationService;
        }
        [HttpPost]
        public async Task<IActionResult> Create(DesignationViewModel model)
        {
            var result = await _designationService.CreateAsync(model);
            return Ok(result);
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _designationService.GetAllAsync());
        }
        [HttpPut("{Id:guid}/activate")]
        public async Task<IActionResult> ActionResult (Guid Id)
        {
            await _designationService.ActivateAsync(Id);
            return Ok("Designation activated successfully");
        }
        [HttpPut("{Id:guid}/deactivate")]
        public async Task<IActionResult> Deactivate (Guid Id)
        {
            await _designationService.DeactivateAsync(Id);
            return Ok("Designation deactivated successfully");
        }
    }
}