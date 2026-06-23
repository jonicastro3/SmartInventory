using SmartInventory.Models;

namespace SmartInventory.Services
{
    /// <summary>
    /// Servicio en memoria que administra los productos con datos mockeados.
    /// Se registra como Singleton en Program.cs, por lo que la misma
    /// instancia (y la misma lista) se reutiliza durante toda la vida
    /// de la aplicación.
    /// </summary>
    public class InMemoryProductService : IProductService
    {
        private readonly List<Product> _products;

        public InMemoryProductService()
        {
            // Datos mockeados iniciales
            _products = new List<Product>
            {
                new Product { Id = 1, Name = "Notebook Lenovo ThinkPad", Category = "Tecnología", Stock = 15, Price = 850000m },
                new Product { Id = 2, Name = "Mouse Logitech M170",      Category = "Tecnología", Stock = 80, Price = 9500m },
                new Product { Id = 3, Name = "Silla Ergonómica",        Category = "Mobiliario", Stock = 10, Price = 120000m },
                new Product { Id = 4, Name = "Monitor LG 24'",          Category = "Tecnología", Stock = 25, Price = 210000m },
                new Product { Id = 5, Name = "Escritorio Melamina",     Category = "Mobiliario", Stock = 8,  Price = 95000m }
            };
        }

        public IEnumerable<Product> GetAll()
        {
            return _products;
        }
    }
}
