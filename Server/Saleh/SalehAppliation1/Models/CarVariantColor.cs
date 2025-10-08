namespace SalehApplication1.Models
{
    public class CarVariantColor
    {
        public int VariantId { get; set; }
        public int ColorId { get; set; }
        public bool IsDefault { get; set; }

        public CarVariant Variant { get; set; } = null!;
        public CarColor Color { get; set; } = null!;
    }
}
