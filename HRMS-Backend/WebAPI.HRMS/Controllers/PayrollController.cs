using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Payroll;
using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [ApiController]
    [Route("api/payroll")]
    public class PayrollController : ControllerBase
    {
        private readonly IPayrollService _payrollService;
        public PayrollController(IPayrollService payrollService)
        {
            _payrollService = payrollService;
        }
        [HttpPost("generate")]
        public async Task<IActionResult> Generate([FromBody] GeneratePayrollViewModel model)
        {
            await _payrollService.GenerateAsync(model);
            return Ok(new { Message = "Payroll generated successfully" });
        }
        [HttpGet("{employeeId:guid}/{year:int}/{month:int}")]
        public async Task<IActionResult> GetPayroll(Guid employeeId, int year, int month)
        {
            var payroll = await _payrollService.GetPayrollAsync(employeeId, year, month);
            return Ok(payroll);
        }
        //[HttpGet("{employeeId:guid}/{year:int}/{month:int}/payslip")]
        //public async Task<IActionResult> GetPayslip(Guid employeeId, int year, int month)
        //{
        //    var payslip = await _payrollService.GetPayslipAsync(employeeId, year, month);
        //    return Ok(payslip);
        //}
        [HttpGet("{employeeId:guid}/{year:int}/{month:int}/payslip")]
        public async Task<IActionResult> GetPayslip(Guid employeeId, int year, int month)
        {
            var pdfBytes = await _payrollService
                .GetPayslipPdfAsync(employeeId, year, month);

            return File(
                pdfBytes,
                "application/pdf",
                $"Payslip_{employeeId}_{month}-{year}.pdf"
            );
        }
        [HttpPost("freeze")]
        public async Task<IActionResult> Freeze([FromQuery] Guid employeeId, [FromQuery] int year, [FromQuery] int month)
        {
            await _payrollService.FreezeAsync(employeeId, year, month);
            return Ok(new { Message = "Payroll frozen successfully" });
        }

        [HttpPost("unfreeze")]
        public async Task<IActionResult> Unfreeze([FromQuery] Guid employeeId, [FromQuery] int year, [FromQuery] int month)
        {
            await _payrollService.UnfreezeAsync(employeeId, year, month);
            return Ok("Payroll unfrozen successfully");
        }
        [HttpGet("list")]
        public async Task<IActionResult> GetGeneratedPayrolls()
        {
            var result = await _payrollService.GetGeneratedPayrollsAsync();
            return Ok(result);
        }

    }
}