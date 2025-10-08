// WebApplication:
// A class introduced in .NET 6 as part of the Minimal APIs approach.
// It simplifies startup configuration — like middleware, routing, DI, etc.

// It contains the static method CreateBuilder.


// WebApplicationBuilder:
// A separate class whose job is to build and configure a WebApplication.
// It holds things like:
// Configuration (appsettings.json, env variables)
// Services (Dependency Injection)
// Logging
// The host itself
//controllers



using Microsoft.EntityFrameworkCore;
using SalehApplication1.Data;
using SalehApplication1.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using System.Text;//Encoding.UTF8 comes from the System.Text namespace.
//.GetBytes(...) converts your JWT secret key (a string) into a byte array, which is required by the SymmetricSecurityKey constructor.


// so basically a static method CreateBuilder of class WebApplication is called which returns an object of type WebApplicationBuilder then that object is stored in var builder which is used to call method Build() of class WebApplication and that method returns an object of type class WebApplication?
var builder = WebApplication.CreateBuilder(args);

// Behind the scenes, it:
// Adds routing.
// Adds model binding.
// Adds JSON serialization.
// Adds API-specific filters and formatters.

//This method adds support for controller-based APIs.Registers controllers in DI
builder.Services.AddControllers();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// Your app (ASP.NET backend) needs to talk to Azure Translator, which is an external service (a Microsoft server on the internet).
// To talk to it, your app needs to:
// Send a request (like: "Translate this text from English to Spanish")
// Wait for a response (like: "Here is the translated text")
//https://api.cognitive.microsofttranslator.com/translate//This is done using the HTTP protocol (HyperText Transfer Protocol) — the same one your browser uses.
// 🔧 And That’s Where HttpClient Comes In
// HttpClient is the tool in .NET that lets you:
// Make HTTP requests (GET, POST, PUT, DELETE, etc.)
// Add headers (like API keys or content type)
// Send JSON data
// Receive the response
builder.Services.AddHttpClient<TranslatorService>();
builder.Services.Configure<CloudinarySettings>(builder.Configuration.GetSection("CloudinarySettings"));//Registers the config class and binds it to the section in
builder.Services.AddScoped<CloudinaryService>();//Registers the service for DI — a new instance is created per request.
builder.Services.AddScoped<TranslatorService>();
builder.Services.AddScoped<JwtService>();
builder.Services.AddScoped<CarCatalogService>();



var jwtSettings = builder.Configuration.GetSection("JwtSettings");

builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>()//Tells Identity to use Entity Framework Core to store user data in your AppDbContext (which includes DbSet<ApplicationUser>).//This allows automatic table creation like AspNetUsers, AspNetRoles, etc.
    .AddDefaultTokenProviders();//Adds default token providers (used for password reset tokens, email confirmation tokens, etc.).


builder.Services.AddAuthentication("Bearer")
    .AddJwtBearer("Bearer", options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]))
        };
    });



builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));




var app = builder.Build();

app.UseCors("AllowReactApp");


//This line connects your controller routes to the HTTP pipeline in your ASP.NET Core app.
//Hey! I have controller classes with [HttpGet], [HttpPost], etc., handle those routes now.
app.MapControllers();

app.Run();

