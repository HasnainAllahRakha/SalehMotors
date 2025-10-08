namespace SalehApplication1.Models
{
    public class Measurement
    {
        public int Id { get; set; }
        public int VariantId { get; set; }
        public int LengthMm { get; set; }
        public int WidthMm { get; set; }
        public int HeightMm { get; set; }
        public int WheelbaseMm { get; set; }
        public int GroundClearanceMm { get; set; }
        public int TrunkCapacityLiters { get; set; }
        public int WheelSizeInches { get; set; }

        public CarVariant Variant { get; set; } = null!;
    }
}
