using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Leave;
using Service.HRMS.CustomeServices.LeaveType;
using System.Runtime.CompilerServices;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [Route("api/[controller]")]
    [ApiController]
    public class LeaveTypeController : ControllerBase
    {
        private readonly ILeaveTypeService leaveTypeService;
        public LeaveTypeController(ILeaveTypeService leaveTypeService) 
        {
            this.leaveTypeService = leaveTypeService;
        }
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] LeaveTypeViewModel model)
        {
             if(!ModelState.IsValid)
                return BadRequest(ModelState);

             var result = await leaveTypeService.CreateAsync(model);
             return Ok(result);
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await leaveTypeService.GetAllAsync());
        }
        [HttpGet("{Id:guid}")]
        public async Task<IActionResult> GetById(Guid Id)
        {
            return Ok(await leaveTypeService.GetByIdAsync(Id));
        }
        [HttpPut("{Id:Guid}")]
        public async Task<IActionResult> Update(Guid Id , LeaveTypeViewModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await leaveTypeService.UpdateAsync(Id, model);
            return Ok("LeaveType Updated Successfully!");
        }
        [HttpDelete("{Id:guid}")]
        public async Task<IActionResult> Delete(Guid Id)
        {
            await leaveTypeService.DeleteAsync(Id);
            return NoContent();
        }
    }
}