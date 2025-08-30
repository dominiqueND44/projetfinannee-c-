namespace RHWebApp.Models
{
    public class TaskRH
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime DateLimite { get; set; }
        public string Status { get; set; } = "EN_COURS"; // EN_COURS, TERMINE

        public int EmployeeId { get; set; }
        public User? Employee { get; set; }
        public int? DepartementId { get; set; }
        public Departement? Departement { get; set; }
    }
}
