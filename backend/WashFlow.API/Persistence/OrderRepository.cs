using Microsoft.EntityFrameworkCore;

namespace WashFlow.API.Persistence;

public interface IOrderRepository
{
    Task<Order> CreateAsync(Order order, CancellationToken token);
    Task<Order?> FindAsync(Guid id, CancellationToken token);
    Task<List<Order>> RecentAsync(CancellationToken token);
}

public sealed class OrderRepository(WashFlowDbContext db) : IOrderRepository
{
    public async Task<Order> CreateAsync(Order order, CancellationToken token)
    {
        db.Orders.Add(order);
        await db.SaveChangesAsync(token);
        return order;
    }

    public Task<Order?> FindAsync(Guid id, CancellationToken token) =>
        db.Orders.AsNoTracking().SingleOrDefaultAsync(o => o.Id == id, token);

    public Task<List<Order>> RecentAsync(CancellationToken token) =>
        db.Orders.AsNoTracking().OrderByDescending(o => o.CreatedAtUtc)
            .ThenByDescending(o => o.Id).Take(50).ToListAsync(token);
}
