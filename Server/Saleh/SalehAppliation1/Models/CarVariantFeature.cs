using SalehApplication1.Models.Enums;

namespace SalehApplication1.Models
{
    public class CarVariantFeature
    {
        public int VariantId { get; set; }
        public int FeatureId { get; set; }
        public AvailabilityStatus AvailabilityStatus { get; set; } = AvailabilityStatus.Available;

        public CarVariant Variant { get; set; } = null!;
        public Feature Feature { get; set; } = null!;
    }
}
