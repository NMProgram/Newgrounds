namespace API.Data.Context;

using Microsoft.EntityFrameworkCore;

/// <summary>
/// Represents an API DbContext.
/// </summary>
internal abstract class APIContext : DbContext
{
    /// <summary>
    /// Creates a new instance of the <see cref="APIContext"/> class.
    /// </summary>
    /// <param name="options">The options to inject the <see cref="DbContext"/> with.</param>
    protected APIContext(DbContextOptions<APIContext> options) : base(options) { }

    /// <summary>
    /// Applies all entity configurations in the current assembly.
    /// </summary>
    /// <param name="modelBuilder">The model builder used to apply the configurations.</param>
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(APIContext).Assembly);
    }
}
