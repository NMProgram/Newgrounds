namespace API.Models;

using BCrypt.Net;

/// <summary>
/// Represents a User entity.
/// </summary>
public class User
{
    /// <summary>
    /// Gets the ID of the user.
    /// </summary>
    internal long ID { get; } = 1;

    /// <summary>
    /// Gets the name of the user.
    /// </summary>
    internal string Name { get; } = "User";

    /// <summary>
    /// Gets the password hash of the user.
    /// </summary>
    internal string PasswordHash { get; } = BCrypt.HashPassword("TestPassword");
}
