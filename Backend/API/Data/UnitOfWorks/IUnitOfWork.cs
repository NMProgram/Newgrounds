namespace API.Data.UnitOfWorks;

using API.Data.Models;
using API.Data.Repositories;

/// <summary>
/// Represents a database transaction.
/// </summary>
internal interface IUnitOfWork : IDisposable
{
    /// <summary>
    /// Gets the repository of users.
    /// </summary>
    /// <value>The repository of users.</value>
    IRepository<User> Users { get; }

    /// <summary>
    /// Saves the tracked changes in the transaction.
    /// </summary>
    /// <returns>The number of tracked changes.</returns>
    Task<int> SaveAsync();
}
