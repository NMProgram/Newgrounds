namespace API.Data.Context;

using API.Data.Models;

using Microsoft.EntityFrameworkCore;

/// <summary>
/// Represents the Newgrounds database context.
/// </summary>
internal sealed class NGContext : APIContext<NGContext>
{
    /// <inheritdoc/>
    internal NGContext(DbContextOptions<NGContext> options) : base(options) { }

    /// <summary>
    /// Gets the rows of the Users table.
    /// </summary>
    /// <value>The set rows of the Users table.</value>
    internal DbSet<User> Users => Set<User>();
}
