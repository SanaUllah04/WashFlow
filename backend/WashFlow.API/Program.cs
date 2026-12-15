using Microsoft.EntityFrameworkCore;
using WashFlow.API.GraphQL.Queries;
using WashFlow.API.Persistence;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins(builder.Configuration["Frontend:Origin"] ?? "http://localhost:3000")
        .AllowAnyHeader().AllowAnyMethod()));

var connectionString = builder.Configuration.GetConnectionString("WashFlow");
if (!string.IsNullOrWhiteSpace(connectionString))
    builder.Services.AddDbContext<WashFlowDbContext>(options => options.UseNpgsql(connectionString));

builder.Services.AddGraphQLServer().AddQueryType<HealthQueries>();

var app = builder.Build();
app.UseCors();
app.MapGet("/health", () => Results.Ok(new { status = "ok" }));
app.MapGraphQL("/graphql");
app.Run();

public partial class Program;
