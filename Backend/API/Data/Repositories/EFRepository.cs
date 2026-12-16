namespace API.Data.Repositories;

using Context;

using Microsoft.EntityFrameworkCore.ChangeTracking;

/// <summary>
/// Represents a generic EF Core repository for querying an <see cref="NGContext"/>.
/// </summary>
/// <typeparam name="TEntity">The type of the entity class.</typeparam>
public sealed class EFRepository<TEntity> : IRepository<TEntity>
where TEntity : class
{
    private readonly NGContext _context;

    /// <summary>
    /// Creates a new instance of the <see cref="EFRepository{TEntity}"/> class.
    /// </summary>
    /// <param name="context">The <see cref="NGContext"/> to inject.</param>
    public EFRepository(NGContext context)
    {
        _context = context;
    }

    /// <inheritdoc/>
    public async Task<TEntity> Add(TEntity entity)
    {
        EntityEntry<TEntity> entry = await _context.AddAsync(entity);
        return entry.Entity;
    }

    /// <inheritdoc/>
    public async Task<TEntity?> Find(params object[] keys)
    {
        return await _context.FindAsync<TEntity>(keys);
    }
}
