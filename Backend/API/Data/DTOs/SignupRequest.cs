namespace API.Data.DTOs;

/// <summary>
/// Represents a user signup request.
/// </summary>
public record SignupRequest
{
    /// <summary>
    /// Gets or sets the username.
    /// </summary>
    /// <value>The set username.</value>
    public required string Username { get; init; }

    /// <summary>
    /// Gets or sets the password.
    /// </summary>
    /// <value>The set password.</value>
    public required string Password { get; init; }

    /// <summary>
    /// Gets or sets the confirmation password.
    /// </summary>
    /// <value>The set confirmation password.</value>
    public required string ConfirmPassword { get; init; }
}
