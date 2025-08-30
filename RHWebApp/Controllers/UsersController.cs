using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RHWebApp.Data;
using RHWebApp.Models;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using RHWebApp.Services;


namespace RHWebApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IPasswordHasherService _passwordHasher;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        // DTOs
        public class UserResponseDto
        {
            public int Id { get; set; }
            public string FullName { get; set; } = string.Empty;
            public string Email { get; set; } = string.Empty;
            public string Role { get; set; } = string.Empty;
            public int? DepartementId { get; set; }
            public string? DepartementName { get; set; }
        }

        public class CreateUserRequest
        {
            [Required] public string FullName { get; set; } = string.Empty;
            [Required, EmailAddress] public string Email { get; set; } = string.Empty;
            [Required] public string PasswordHash { get; set; } = string.Empty;
            [Required] public string Role { get; set; } = string.Empty;
            public int? DepartementId { get; set; }
        }

        public class UpdateUserRequest
        {
            [Required] public string FullName { get; set; } = string.Empty;
            [Required, EmailAddress] public string Email { get; set; } = string.Empty;
            [Required] public string Role { get; set; } = string.Empty;
            public int? DepartementId { get; set; }
            public string? Password { get; set; }
        }

        // GET: api/Users
        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserResponseDto>>> GetUsers()
        {
            var users = await _context.Users
                .Include(u => u.Departement)
                .Select(u => new UserResponseDto
                {
                    Id = u.Id,
                    FullName = u.FullName,
                    Email = u.Email,
                    Role = u.Role.ToString(),
                    DepartementId = u.DepartementId,
                    DepartementName = u.Departement != null ? u.Departement.Name : null
                })
                .ToListAsync();

            return Ok(users);
        }

        // GET: api/Users/5
        [HttpGet("{id}")]
        public async Task<ActionResult<UserResponseDto>> GetUser(int id)
        {
            var user = await _context.Users
                .Include(u => u.Departement)
                .Where(u => u.Id == id)
                .Select(u => new UserResponseDto
                {
                    Id = u.Id,
                    FullName = u.FullName,
                    Email = u.Email,
                    Role = u.Role.ToString(),
                    DepartementId = u.DepartementId,
                    DepartementName = u.Departement != null ? u.Departement.Name : null
                })
                .FirstOrDefaultAsync();

            if (user == null) return NotFound(new { message = "Utilisateur non trouvé" });

            return Ok(user);
        }

        // POST: api/Users
        [HttpPost]
        public async Task<ActionResult<UserResponseDto>> PostUser([FromBody] CreateUserRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(new { errors = ModelState });

            if (await _context.Users.AnyAsync(u => u.Email == request.Email))
                return BadRequest(new { message = "Cet email est déjà utilisé" });

            if (!Enum.TryParse<UserRole>(request.Role, out var userRole))
                return BadRequest(new { message = "Rôle invalide. Valeurs acceptées: ADMIN, MANAGER, EMPLOYE" });

            var user = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                PasswordHash = request.PasswordHash,
                Role = userRole,
                DepartementId = request.DepartementId
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            await _context.Entry(user).Reference(u => u.Departement).LoadAsync();

            var userResponse = new UserResponseDto
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role.ToString(),
                DepartementId = user.DepartementId,
                DepartementName = user.Departement?.Name
            };

            return CreatedAtAction("GetUser", new { id = user.Id }, userResponse);
        }

        // PUT: api/Users/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUser(int id, [FromBody] UpdateUserRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(new { errors = ModelState });

            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound(new { message = "Utilisateur non trouvé" });

            if (await _context.Users.AnyAsync(u => u.Email == request.Email && u.Id != id))
                return BadRequest(new { message = "Cet email est déjà utilisé par un autre utilisateur" });

            if (!Enum.TryParse<UserRole>(request.Role, out var userRole))
                return BadRequest(new { message = "Rôle invalide. Valeurs acceptées: ADMIN, MANAGER, EMPLOYE" });

            user.FullName = request.FullName;
            user.Email = request.Email;
            user.Role = userRole;
            user.DepartementId = request.DepartementId;

            if (!string.IsNullOrEmpty(request.Password))
                user.PasswordHash = request.Password;

            _context.Entry(user).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Users/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound(new { message = "Utilisateur non trouvé" });

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // ASSIGNER UN UTILISATEUR À UN DÉPARTEMENT
        [HttpPut("{id}/departement/{departementId}")]
        public async Task<IActionResult> AssignToDepartement(int id, int departementId)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound(new { message = "Utilisateur non trouvé" });

            var departement = await _context.Departements.FindAsync(departementId);
            if (departement == null) return NotFound(new { message = "Département non trouvé" });

            user.DepartementId = departementId;
            await _context.SaveChangesAsync();

            return Ok(new { message = $"Utilisateur {user.FullName} assigné au département {departement.Name}" });
        }

        // ✅ API qui renvoie les employés du manager connecté
        [HttpGet("by-manager")]
        [Authorize(Roles = "MANAGER")] // correspond au UserRole.MANAGER
        public async Task<ActionResult<IEnumerable<User>>> GetEmployeesByManager()
        {
            var managerEmail = User.FindFirstValue(ClaimTypes.NameIdentifier)
                               ?? User.FindFirstValue(ClaimTypes.Email);

            if (managerEmail == null)
                return Unauthorized();

            var manager = await _context.Users
                .Include(u => u.Departement)
                .FirstOrDefaultAsync(u => u.Email == managerEmail && u.Role == UserRole.MANAGER);

            if (manager == null)
                return NotFound("Manager non trouvé");

            if (manager.DepartementId == null)
                return BadRequest("Le manager n'est associé à aucun département");

            var employees = await _context.Users
                .Where(u => u.DepartementId == manager.DepartementId && u.Role == UserRole.EMPLOYE)
                .ToListAsync();

            return Ok(employees);
        }
        public class CreateEmployeeByManagerRequest
        {
            [Required] public string FullName { get; set; } = string.Empty;
            [Required, EmailAddress] public string Email { get; set; } = string.Empty;
            [Required] public string Password { get; set; } = string.Empty;
        }



        [Authorize(Roles = "MANAGER")]
        [HttpPost("add-by-manager")]
        public async Task<ActionResult<UserResponseDto>> AddEmployeeByManager([FromBody] CreateEmployeeByManagerRequest request)
        {
            var managerEmail = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (managerEmail == null)
                return Unauthorized(new { message = "Manager non authentifié" });

            var manager = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == managerEmail && u.Role == UserRole.MANAGER);
            if (manager == null)
                return NotFound(new { message = "Manager non trouvé" });

            if (manager.DepartementId == null)
                return BadRequest(new { message = "Le manager n'est associé à aucun département" });

            var newUser = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                Role = UserRole.EMPLOYE,
                DepartementId = manager.DepartementId,
                PasswordHash = _passwordHasher.HashPassword(request.Password) // ✅ même service que Register
            };

            _context.Users.Add(newUser);
            await _context.SaveChangesAsync();

            await _context.Entry(newUser).Reference(u => u.Departement).LoadAsync();

            var response = new UserResponseDto
            {
                Id = newUser.Id,
                FullName = newUser.FullName,
                Email = newUser.Email,
                Role = newUser.Role.ToString(),
                DepartementId = newUser.DepartementId,
                DepartementName = newUser.Departement?.Name
            };

            return CreatedAtAction(nameof(GetUser), new { id = newUser.Id }, response);
        }


        [HttpGet("test-claims")]
        [Authorize]
        public IActionResult TestClaims()
        {
            return Ok(User.Claims.Select(c => new { c.Type, c.Value }));
        }

        private bool UserExists(int id) => _context.Users.Any(e => e.Id == id);
    }
}
