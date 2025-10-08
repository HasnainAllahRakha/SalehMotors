namespace SalehApplication1.Models
{
    public class EngineSpecification
    {
        public int Id { get; set; }
        public int VariantId { get; set; }
        public double DisplacementLiters { get; set; }
        public string EngineType { get; set; } = "";    // e.g., "4 Cylinder"
        public string EngineSystem { get; set; } = "";  // e.g., "Hybrid"
        public string ValveTrain { get; set; } = "";    // e.g., "16 valves"
        public int MaximumPowerHp { get; set; }
        public int TorqueNewton { get; set; }
        public double FuelEconomyKml { get; set; }
        public string FuelType { get; set; } = "";      // e.g., "Petrol Hybrid"

        public CarVariant Variant { get; set; } = null!;
    }
}
