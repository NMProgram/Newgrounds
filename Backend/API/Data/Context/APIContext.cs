namespace API.Data.Context;

using Microsoft.EntityFrameworkCore;

/// <summary>
/// Represents an API <see cref="DbContext"/>.
/// </summary>
/// <typeparam name="TContext">The type of the inheriting context.</typeparam>
internal abstract class APIContext<TContext> : DbContext
where TContext : APIContext<TContext>
{
    /// <summary>
    /// Creates a new instance of the <typeparamref name="TContext"/> class.
    /// </summary>
    /// <param name="options">The options to inject the <see cref="DbContext"/> with.</param>
    protected APIContext(DbContextOptions<TContext> options) : base(options) { }

    /// <summary>
    /// Applies all entity configurations in the current assembly.
    /// </summary>
    /// <param name="modelBuilder">The model builder used to apply the configurations.</param>
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(NGContext).Assembly);
    }
}
