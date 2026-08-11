using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TaskManager.Services;
using TaskManager.ViewModels;
using TaskManager.ViewModels.Common;

namespace TaskManager.Api.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    [Authorize]
    public class ApplicationUserController : ControllerBase
    {
        private readonly IApplicationUser repo;
        public ApplicationUserController(IApplicationUser _repo)
        {
            repo = _repo;
        }
        [AllowAnonymous]
        [HttpPost]
        public async Task<IActionResult> Authenticate(AuthUserVm auth)
        {
            var result = await repo.Authenticate(auth);
            return Ok(result);
        }
        [AllowAnonymous]
        [HttpPost]
        public async Task<IActionResult> GoogleAuthenticate(GoogleAuthVm model)
        {
            var result = await repo.GoogleAuthenticate(model.IdToken);
            return Ok(result);
        }
    }
}
