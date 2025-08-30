using BCrypt.Net;
using RHWebApp.Services;

public class PasswordHasherService : IPasswordHasherService
{
    // Hash un mot de passe en utilisant BCrypt
    public string HashPassword(string password)
    {
        // WorkFactor par défaut est 10, tu peux l’ajuster
        return BCrypt.Net.BCrypt.HashPassword(password);
    }

    // Vérifie qu’un mot de passe correspond au hash stocké
    public bool VerifyPassword(string password, string passwordHash)
    {
        return BCrypt.Net.BCrypt.Verify(password, passwordHash);
    }
}
