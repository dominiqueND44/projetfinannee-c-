using System.ComponentModel.DataAnnotations;
using System.Threading.Tasks;

namespace RHWebApp.Models
{
    public class User
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Le nom complet est requis.")]
        public required string FullName { get; set; }

        [Required(ErrorMessage = "L'email est requis.")]
        [EmailAddress(ErrorMessage = "Format d'email invalide.")]
        public required string Email { get; set; }

        [Required(ErrorMessage = "Le mot de passe est requis.")]
        public required string PasswordHash { get; set; }

        [Required(ErrorMessage = "Le rôle est requis.")]
        public required UserRole Role { get; set; }

        public int? DepartementId { get; set; }
        public Departement? Departement { get; set; }

        public ICollection<TaskRH>? Tasks { get; set; }
    }
}
