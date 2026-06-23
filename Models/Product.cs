namespace SmartInventory.Models
{
    /// <summary>
    /// Representa un producto dentro del sistema de inventario.
    /// </summary>
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public int Stock { get; set; }
        public decimal Price { get; set; }
    }
}
