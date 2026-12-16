namespace API;

using API.Data.Context;
using API.Data.Repositories;
using API.Data.UnitOfWorks;

using Microsoft.EntityFrameworkCore;

internal class Program
{
    private static void Main(string[] args)
    {
        WebApplication app = BuildApp(args);

        app.MapGet("/", () => "Hello World!");

        app.Run();
    }

    private static WebApplication BuildApp(string[] args)
    {
        WebApplicationBuilder builder = WebApplication.CreateBuilder(args);
        InjectDbContext(builder);
        InjectServices(builder);
        
        return builder.Build();
    }

    private static IServiceCollection InjectDbContext(WebApplicationBuilder builder)
    {
        string conString = builder.Configuration.GetConnectionString("DefaultConnection") 
            ?? throw new InvalidOperationException("No connection string was set.");
        
        return builder.Services.AddDbContext<NGContext>(options => options.UseNpgsql(conString));
    }

    private static IServiceCollection InjectServices(WebApplicationBuilder builder) => builder.Services
    .AddScoped(typeof(IRepository<>), typeof(EFRepository<>))
    .AddScoped<IUnitOfWork, NGUnitOfWork>();
}
