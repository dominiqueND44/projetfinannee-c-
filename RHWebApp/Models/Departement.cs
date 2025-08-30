using System.ComponentModel.DataAnnotations;
using System.Threading.Tasks;
namespace RHWebApp.Models
{
  
    public class Departement
    {
        public int Id { get; set; }

        [Required (ErrorMessage = "Le nom du département est requis.")]
        public required string Name { get; set; } = string.Empty;

        public int? ManagerId { get; set; }
        public User? Manager { get; set; }

        public ICollection<User>? Employees { get; set; }
    }
}
