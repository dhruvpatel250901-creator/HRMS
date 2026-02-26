using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.PerformanceReview;

[Authorize(Roles = "Admin,HR")]
[ApiController]
[Route("api/performance-review")]
public class PerformanceReviewController : ControllerBase
{
    private readonly IPerformanceReviewService _service;

    public PerformanceReviewController(IPerformanceReviewService service)
    {
        _service = service;
    }

    [HttpPost("generate")]
    public async Task<IActionResult> Generate(
    [FromBody] PerformanceReviewViewModel model)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        try
        {
            var result = await _service.GenerateAsync(model);
            return Ok(result);
        }
        catch (BusinessException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }


    [HttpGet("{employeeId:guid}/{year:int}/{month:int}")]
    public async Task<IActionResult> Get(
        Guid employeeId,
        int year,
        int month
    )
    {
        var result = await _service.GetAsync(employeeId, year, month);
        return Ok(result);
    }

    [HttpPut("{reviewId:guid}/finalize")]
    public async Task<IActionResult> Finalize(Guid reviewId,[FromBody] FinalizePerformanceReviewRequest request)
    {
        await _service.FinalizeAsync(reviewId, request?.Remarks);
        return Ok(new { Message = "Performance review finalized successfully" });
    }


    [HttpGet]
    public async Task<IActionResult> GetAll(
        [FromQuery] Guid? employeeId,
        [FromQuery] int? year,
        [FromQuery] int? month,
        [FromQuery] PerformanceReviewStatus? status
    )
    {
        var result = await _service.GetAllAsync(
            employeeId,
            year,
            month,
            status
        );

        return Ok(result);
    }
}
