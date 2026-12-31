using WashFlow.API.Persistence;

namespace WashFlow.API.GraphQL.Queries;

[ExtendObjectType(typeof(HealthQueries))]
public sealed class OrderQueries
{
    public Task<Order?> GetOrderAsync(Guid id, [Service] IOrderRepository repository, CancellationToken token) =>
        repository.FindAsync(id, token);

    public Task<List<Order>> GetRecentOrdersAsync([Service] IOrderRepository repository, CancellationToken token) =>
        repository.RecentAsync(token);
}
