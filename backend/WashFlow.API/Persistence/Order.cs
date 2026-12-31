namespace WashFlow.API.Persistence;

public sealed class Order
{
    public Guid Id { get; init; } = Guid.NewGuid();
    public required string CustomerName { get; init; }
    public required string Service { get; init; }
    public required int ItemCount { get; init; }
    public DateTime CreatedAtUtc { get; init; } = DateTime.UtcNow;
}
