using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RHWebApp.Data;
using RHWebApp.Models; // <-- Assure-toi que UserRole est dans ce namespace
using RHWebApp.Services;
using System.Threading.Tasks;

namespace RHWebApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IPasswordHasherService _passwordHasher;
        private readonly JwtToken _jwtToken;

        public AuthController(AppDbContext context, IPasswordHasherService passwordHasher, JwtToken jwtToken)
        {
            _context = context;
            _passwordHasher = passwordHasher;
            _jwtToken = jwtToken;
        }

        public class RegisterUserRequest
        {
            public string FullName { get; set; } = string.Empty;
            public string Email { get; set; } = string.Empty;
            public string Password { get; set; } = string.Empty;
            public string? Role { get; set; } // garder string ici
            public int? DepartementId { get; set; }
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterUserRequest request)
        {
            if (await _context.Users.AnyAsync(u => u.Email == request.Email))
                return BadRequest("Email déjà utilisé.");

            UserRole roleEnum;
            if (string.IsNullOrEmpty(request.Role) ||
                !Enum.TryParse<UserRole>(request.Role, true, out roleEnum))
            {
                roleEnum = UserRole.EMPLOYE;
            }

            if (roleEnum == UserRole.ADMIN)
            {
                request.DepartementId = null;
            }
            else
            {
                if (!request.DepartementId.HasValue)
                    return BadRequest("Le département est obligatoire.");
            }

            var user = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                PasswordHash = _passwordHasher.HashPassword(request.Password),
                Role = roleEnum,
                DepartementId = request.DepartementId
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            var token = _jwtToken.GenerateToken(user.Email, user.Role.ToString());

            return Ok(new
            {
                message = "Inscription réussie",
                token,
                user.Email,
                Role = user.Role.ToString()
            });
        }



        // DTO pour login
        public class LoginRequest
        {
            public string Email { get; set; } = string.Empty;
            public string Password { get; set; } = string.Empty;
        }


        private int GetCurrentUserId()
        {
            var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == "id");
            if (userIdClaim == null) throw new Exception("ID utilisateur non trouvé dans le token.");
            return int.Parse(userIdClaim.Value);
        }

        // Endpoint login
        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest login)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == login.Email);
            if (user == null || !_passwordHasher.VerifyPassword(login.Password, user.PasswordHash))
                return Unauthorized("Email ou mot de passe incorrect.");

            var token = _jwtToken.GenerateToken(user.Email, user.Role.ToString());

            return Ok(new
            {
                message = "Connexion réussie",
                token,
                user.Email,
                Role = user.Role.ToString()
            });
        }

       

    }
}
