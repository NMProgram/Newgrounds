namespace API.Data.Models;

using BCrypt.Net;

/// <summary>
/// Represents a User entity.
/// </summary>
public class User
{
    /// <summary>
    /// Gets the ID of the user.
    /// </summary>
    /// <value>The ID of the user.</value>
    internal long ID { get; } = 1;

    /// <summary>
    /// Gets the name of the user.
    /// </summary>
    /// <value>The name of the user.</value>
    internal string Name { get; } = "User";

    /// <summary>
    /// Gets the password hash of the user.
    /// </summary>
    /// <value>The password hash of the user.</value>
    internal string PasswordHash { get; } = BCrypt.HashPassword("TestPassword");
}
