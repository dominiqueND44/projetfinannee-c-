using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RHWebApp.Data;
using RHWebApp.Models;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace RHWebApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TaskRHsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TaskRHsController(AppDbContext context)
        {
            _context = context;
        }

        // 🔹 EMPLOYE : voir ses propres tâches
        // 🔹 MANAGER : voir toutes les tâches de son département
        [HttpGet]
        [Authorize(Roles = "EMPLOYE,MANAGER,ADMIN")]
        public async Task<IActionResult> GetTasks()
        {
            var userEmail = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;

            var user = await _context.Users
                .Include(u => u.Departement)
                .FirstOrDefaultAsync(u => u.Email == userEmail);

            if (user == null) return Unauthorized("Utilisateur introuvable.");

            IQueryable<TaskRH> query = _context.Tasks
                .Include(t => t.Employee)
                .Include(t => t.Departement);

            if (userRole == "EMPLOYE")
            {
                query = query.Where(t => t.EmployeeId == user.Id);
            }
            else if (userRole == "MANAGER")
            {
                query = query.Where(t => t.DepartementId == user.DepartementId);
            }

            return Ok(await query.ToListAsync());
        }

        // 🔹 MANAGER : créer une tâche pour un employé de son département
        [HttpPost]
        [Authorize(Roles = "MANAGER,ADMIN")]
        public async Task<IActionResult> CreateTask([FromBody] TaskRH task)
        {
            var managerEmail = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var manager = await _context.Users
                .Include(u => u.Departement)
                .FirstOrDefaultAsync(u => u.Email == managerEmail);

            if (manager == null) return Unauthorized("Manager introuvable.");

            var employee = await _context.Users.FindAsync(task.EmployeeId);
            if (employee == null || employee.DepartementId != manager.DepartementId)
                return Forbid("Vous ne pouvez créer une tâche que pour un employé de votre département.");

            task.DepartementId = manager.DepartementId;
            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();

            return Ok(task);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "EMPLOYE,MANAGER,ADMIN")]
        public async Task<IActionResult> UpdateTask(int id, [FromBody] TaskRH updatedTask)
        {
            var userEmail = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;

            var user = await _context.Users
                .Include(u => u.Departement)
                .FirstOrDefaultAsync(u => u.Email == userEmail);

            if (user == null) return Unauthorized();

            var task = await _context.Tasks
                .Include(t => t.Employee)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (task == null) return NotFound();

            if (userRole == "EMPLOYE")
            {
                // L'employé ne peut modifier que sa propre tâche
                if (task.EmployeeId != user.Id)
                    return Forbid("Vous ne pouvez modifier que vos propres tâches.");

                // Modification limitée au statut
                task.Status = updatedTask.Status;
            }
            else if (userRole == "MANAGER")
            {
                // Le manager ne peut modifier que les tâches de son département
                if (task.DepartementId != user.DepartementId)
                    return Forbid("Vous ne pouvez modifier que les tâches de votre département.");

                // Modification complète
                task.Title = updatedTask.Title;
                task.Description = updatedTask.Description;
                task.Status = updatedTask.Status;
                task.DateLimite = updatedTask.DateLimite;
                task.EmployeeId = updatedTask.EmployeeId;
            }

            await _context.SaveChangesAsync();
            return Ok(task);
        }


        // 🔹 MANAGER uniquement : supprimer une tâche de son département
        [HttpDelete("{id}")]
        [Authorize(Roles = "MANAGER,ADMIN")]
        public async Task<IActionResult> DeleteTask(int id)
        {
            var managerEmail = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var manager = await _context.Users
                .Include(u => u.Departement)
                .FirstOrDefaultAsync(u => u.Email == managerEmail);

            if (manager == null || manager.Departement == null)
                return Unauthorized("Manager introuvable ou département non défini.");

            var task = await _context.Tasks
                .Include(t => t.Employee)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (task == null) return NotFound();

            if (task.DepartementId != manager.DepartementId)
                return Forbid("Vous ne pouvez supprimer que les tâches de votre département.");

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();

            return Ok("Tâche supprimée.");
        }
    }
}
