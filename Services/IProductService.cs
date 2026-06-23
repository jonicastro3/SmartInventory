using SmartInventory.Models;

namespace SmartInventory.Services
{
    /// <summary>
    /// Contrato para la administración de productos.
    /// </summary>
    public interface IProductService
    {
        IEnumerable<Product> GetAll();
    }
}
