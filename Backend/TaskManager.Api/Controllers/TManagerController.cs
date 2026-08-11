using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TaskManager.Enums;
using TaskManager.Repositories;
using TaskManager.Services;
using TaskManager.ViewModels;

namespace TaskManager.Api.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class TManagerController : ControllerBase
    {
        private readonly ITManager manager;
        public TManagerController(ITManager _manager)
        {
            manager = _manager;
        }
        [AllowAnonymous]
        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(manager.GetAll());
        }
        [AllowAnonymous]
        [HttpGet]
        public IActionResult GetCompletedTask()
        {
            return Ok(manager.GetCompletedTask());
        }
        [AllowAnonymous]
        [HttpGet]
        public IActionResult GetInCompletedTask()
        {
            return Ok(manager.GetInCompletedTask());
        }
        [Authorize]
        [HttpPost]
        public IActionResult Add(TManagerVm model)
        {
            return Ok(manager.Add(model));
        }
        [Authorize]
        [HttpPost]
        public IActionResult Update(TManagerVm model)
        {
            return Ok(manager.Update(model));
        }
        [Authorize]
        [HttpPost]
        public IActionResult Delete(int Id)
        {
            return Ok(manager.Delete(Id));
        }
    }
}
