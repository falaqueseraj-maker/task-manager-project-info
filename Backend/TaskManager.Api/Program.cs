using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Scalar.AspNetCore;
using System.Text;
using TaskManager.Models;
using TaskManager.Repositories;
using TaskManager.Services;
using TaskManager.ViewModels;
using TaskManager.ViewModels.Common;

var builder = WebApplication.CreateBuilder(args);
IConfiguration configuration = builder.Configuration;

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi(o =>
{
    o.AddDocumentTransformer((document, _, _) =>
    {
        document.Components ??= new OpenApiComponents();
        document.Components.SecuritySchemes.Add(JwtBearerDefaults.AuthenticationScheme, new OpenApiSecurityScheme
        {
            BearerFormat = JwtBearerDefaults.AuthenticationScheme,
            Scheme = JwtBearerDefaults.AuthenticationScheme,
            Type = SecuritySchemeType.Http
        });
        return Task.CompletedTask;
    });
});

builder.Services.AddDbContextPool<ApplicationDbContext>(e =>
{
    e.UseMySQL(configuration.GetConnectionString("LocalConnection"),
        x => x.MigrationsAssembly("TaskManager.Api"));
});
builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
     .AddDefaultTokenProviders();

builder.Services.AddScoped<IApplicationUser, ApplicationUserRepository>();
builder.Services.AddScoped<ITManager, TManagerRepository>();

var authSettings = configuration.GetSection("GoogleAuthSettings");
builder.Services.Configure<GoogleAuthSettingsVm>(authSettings);

var jwtSettings = configuration.GetSection("Jwt");
builder.Services.Configure<JwtSettingsVm>(jwtSettings);

var jwtData = jwtSettings.Get<JwtSettingsVm>();
var key = Encoding.ASCII.GetBytes(jwtData.Key);

builder.Services.AddAuthentication(x =>
{
    x.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    x.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
}
).AddJwtBearer(x =>
{
    x.RequireHttpsMetadata = false;
    x.SaveToken = true;
    x.TokenValidationParameters = new TokenValidationParameters
    {
        ValidAudience = jwtData.Audience,
        ValidIssuer = jwtData.Issuer,
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ValidateLifetime = true,
        ClockSkew = TimeSpan.Zero
    };
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
}
app.UseCors(x => x.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
app.MapOpenApi();
app.MapScalarApiReference("/", x =>
{
    x.WithTitle("Task Manager");
    x.Theme = ScalarTheme.Kepler;
    x.Authentication = new ScalarAuthenticationOptions { PreferredSecurityScheme = JwtBearerDefaults.AuthenticationScheme };
});
app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
