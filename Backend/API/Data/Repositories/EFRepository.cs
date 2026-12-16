namespace API.Data.Repositories;

using Context;

/// <summary>
/// Represents a generic EF Core repository for querying the <see cref="APIContext"/>.
/// </summary>
/// <typeparam name="TEntity">The type of the entity class.</typeparam>
internal class EFRepository<TEntity> : IRepository<TEntity>
where TEntity : class
{
    private readonly APIContext _context;

    /// <summary>
    /// Creates a new instance of the <see cref="EFRepository{TEntity}"/> class.
    /// </summary>
    /// <param name="context">The <see cref="APIContext"/> to inject.</param>
    internal EFRepository(APIContext context)
    {
        _context = context;
    }

    /// <inheritdoc/>
    public Task<TEntity> Add(TEntity entity)
    {
        throw new NotImplementedException();
    }

    public Task<TEntity?> Find(params object[] keys)
    {
        throw new NotImplementedException();
    }
}
