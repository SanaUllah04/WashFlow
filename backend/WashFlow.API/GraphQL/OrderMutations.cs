using WashFlow.API.Persistence;

namespace WashFlow.API.GraphQL;

public sealed record CreateOrderInput(string CustomerName, string Service, int ItemCount);

public sealed class OrderMutations
{
    public Task<Order> CreateOrderAsync(CreateOrderInput input, [Service] IOrderRepository repository, CancellationToken token)
    {
        var name = input.CustomerName.Trim();
        var service = input.Service.Trim();
        if (name.Length is 0 or > 150 || service.Length is 0 or > 100 || input.ItemCount < 1)
            throw new GraphQLException(ErrorBuilder.New().SetCode("INVALID_ORDER")
                .SetMessage("Provide a customer name (1-150 characters), service (1-100 characters) and positive item count.").Build());

        return repository.CreateAsync(new Order
        {
            CustomerName = name,
            Service = service,
            ItemCount = input.ItemCount
        }, token);
    }
}
