namespace API.Data.Repositories;

using Context;

/// <summary>
/// Represents a collection of methods for querying an <see cref="APIContext{TContext}"/>
/// </summary>
/// <typeparam name="TEntity">The type of the entity class.</typeparam>
internal interface IRepository<TEntity>
where TEntity : class
{
    /// <summary>
    /// Adds a new <typeparamref name="TEntity"/> to the database.
    /// </summary>
    /// <param name="entity">The entity to add.</param>
    /// <returns>The added <typeparamref name="TEntity"/>, if successful.</returns>
    Task<TEntity> Add(TEntity entity);

    /// <summary>
    /// Finds a <typeparamref name="TEntity"/> by its primary key values.
    /// </summary>
    /// <param name="keys">The keys composing the primary key to search for.</param>
    /// <returns>
    /// The <typeparamref name="TEntity"/> with the provided primary key 
    /// -or- 
    /// null if no match was found.
    /// </returns>
    Task<TEntity?> Find(params object[] keys);
}
