using SmartInventory.Services;

var builder = WebApplication.CreateBuilder(args);

// Agrega los servicios de controladores (MVC API)
builder.Services.AddControllers();

// Swagger / OpenAPI para documentación y pruebas
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Inyección del servicio de productos como Singleton:
// una única instancia compartida durante toda la vida de la app.
builder.Services.AddSingleton<IProductService, InMemoryProductService>();

// CORS: permite que el frontend (servido por Vite en localhost:5173)
// consuma esta API durante el desarrollo. En producción conviene
// restringir el origin al dominio real donde se despliegue el frontend.
const string FrontendCorsPolicy = "FrontendCorsPolicy";
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCorsPolicy, policy =>
    {
        policy
            .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configuración del pipeline HTTP
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors(FrontendCorsPolicy);

app.UseAuthorization();

app.MapControllers();

app.Run();
