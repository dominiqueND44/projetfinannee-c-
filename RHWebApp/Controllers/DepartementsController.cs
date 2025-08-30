using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RHWebApp.Data;
using RHWebApp.Models;

namespace RHWebApp.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class DepartementsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DepartementsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Departements
        [AllowAnonymous]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Departement>>> GetDepartements()
        {
            return await _context.Departements
                                 .Include(d => d.Manager)
                                 .ToListAsync();
        }

        // GET: api/Departements/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Departement>> GetDepartement(int id)
        {
            var departement = await _context.Departements
                                            .Include(d => d.Manager)
                                            .FirstOrDefaultAsync(d => d.Id == id);

            if (departement == null)
                return NotFound();

            return departement;
        }

        // GET: api/Users/Managers
        [HttpGet("/api/Users/Managers")]
        public async Task<ActionResult<IEnumerable<User>>> GetManagers()
        {
            return await _context.Users
                                 .Where(u => u.Role == UserRole.MANAGER)
                                 .ToListAsync();
        }

        // POST: api/Departements
        [HttpPost]
        public async Task<ActionResult<Departement>> PostDepartement(Departement departement)
        {
            _context.Departements.Add(departement);
            await _context.SaveChangesAsync();

            await _context.Entry(departement).Reference(d => d.Manager).LoadAsync();

            return CreatedAtAction(nameof(GetDepartement), new { id = departement.Id }, departement);
        }

        // PUT: api/Departements/5
        [HttpPut("{id}")]
        public async Task<ActionResult<Departement>> PutDepartement(int id, Departement departement)
        {
            var existing = await _context.Departements.FindAsync(id);
            if (existing == null) return NotFound();

            existing.Name = departement.Name;
            existing.ManagerId = departement.ManagerId;

            await _context.SaveChangesAsync();
            await _context.Entry(existing).Reference(d => d.Manager).LoadAsync();

            return Ok(existing);
        }

        // DELETE: api/Departements/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDepartement(int id)
        {
            var departement = await _context.Departements.FindAsync(id);
            if (departement == null) return NotFound();

            _context.Departements.Remove(departement);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
