namespace API.Data.UnitOfWorks;

using API.Data.Context;
using API.Data.Models;
using API.Data.Repositories;

/// <summary>
/// Represents a Newgrounds database transaction.
/// </summary>
internal sealed class NGUnitOfWork : IUnitOfWork
{
    private readonly APIContext _context;

    /// <summary>
    /// Creates a new instance of the <see cref="NGUnitOfWork"/> class.
    /// </summary>
    /// <param name="context">The context to inject into the transaction.</param>
    /// <param name="users">The repository of users to inject.</param>
    internal NGUnitOfWork(APIContext context, IRepository<User> users)
    {
        _context = context;
        Users = users;
    }

    /// <inheritdoc/>
    public IRepository<User> Users { get; }

    /// <summary>
    /// Disposes the transaction.
    /// </summary>
    public void Dispose() => _context.Dispose();

    /// <inheritdoc/>
    public Task<int> SaveAsync() => _context.SaveChangesAsync();
}
