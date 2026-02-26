using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.ProfileService;
using System.Security.Claims;

namespace WebAPI.HRMS.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/profile")]
    public class ProfileController : ControllerBase
    {
        private readonly IProfileService _profileService;
        public ProfileController(IProfileService profileService)
        {
            _profileService = profileService;
        }
        [HttpGet("me")]
        public async Task<IActionResult> GetMyProfile()
        {
            var userId = GetUserIdFromClaims();
            var result = await _profileService.GetMyProfileAsync(userId);
            return Ok(result);
        }
        [HttpPut]
        public async Task<IActionResult> UpdateProfile([FromBody] ProfileViewModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userId = GetUserIdFromClaims();

            if (model.UserId != userId)
                return Forbid();

            await _profileService.UpdateProfileAsync(model);
            return NoContent();
        }
        private Guid GetUserIdFromClaims()
        {
            var claim =
                User.FindFirst(ClaimTypes.NameIdentifier) ??
                User.FindFirst("UserId");

            if (claim == null)
                throw new UnauthorizedAccessException("UserId claim not found");

            return Guid.Parse(claim.Value);
        }
    }
}