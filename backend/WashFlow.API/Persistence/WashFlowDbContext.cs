using Microsoft.EntityFrameworkCore;

namespace WashFlow.API.Persistence;

public sealed class WashFlowDbContext(DbContextOptions<WashFlowDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        var order = modelBuilder.Entity<Order>();
        order.Property(o => o.CustomerName).HasMaxLength(150);
        order.Property(o => o.Service).HasMaxLength(100);
        order.HasIndex(o => new { o.CreatedAtUtc, o.Id });
        order.ToTable(t => t.HasCheckConstraint("CK_Orders_ItemCount", "\"ItemCount\" > 0"));
    }
}
