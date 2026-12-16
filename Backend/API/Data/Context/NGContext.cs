namespace API.Data.Context;

using API.Data.Models;

using Microsoft.EntityFrameworkCore;

/// <summary>
/// Represents the Newgrounds DbContext.
/// </summary>
internal sealed class NGContext : APIContext
{
    /// <summary>
    /// Creates a new instance of the <see cref="NGContext"/> class.
    /// </summary>
    /// <inheritdoc/>
    internal NGContext(DbContextOptions<APIContext> options) : base(options) { }

    /// <summary>
    /// Gets the rows of the Users table.
    /// </summary>
    /// <value>The set rows of the Users table.</value>
    internal DbSet<User> Users => Set<User>();
}
