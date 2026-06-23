using Microsoft.AspNetCore.Mvc;

namespace SmartInventory.Controllers
{
    /// <summary>
    /// Controlador base utilizado para verificar que la API está activa.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class StatusController : ControllerBase
    {
        // GET: api/status/ping
        [HttpGet("Ping")]
        public IActionResult Ping()
        {
            return Ok("pong");
        }
    }
}
