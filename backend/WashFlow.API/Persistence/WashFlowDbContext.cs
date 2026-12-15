using Microsoft.EntityFrameworkCore;

namespace WashFlow.API.Persistence;

public sealed class WashFlowDbContext(DbContextOptions<WashFlowDbContext> options) : DbContext(options);
