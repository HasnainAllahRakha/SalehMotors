using SalehApplication1.Models.Enums;

namespace SalehApplication1.Models
{
    public class CarVariant
    {
        public int Id { get; set; }
        public int ModelId { get; set; }          // FK -> CarModel
        public string VariantNameEn { get; set; } = "";
        public string VariantNameAr { get; set; } = "";
        public decimal Price { get; set; }
        public decimal? DiscountedPrice { get; set; }
        public AvailabilityStatus AvailabilityStatus { get; set; } = AvailabilityStatus.Available;

        public CarModel Model { get; set; } = null!;
        public EngineSpecification? Engine { get; set; }
        public TransmissionSpecification? Transmission { get; set; }
        public Measurement? Measurement { get; set; }
        public ICollection<CarVariantFeature> VariantFeatures { get; set; } = new List<CarVariantFeature>();
        public ICollection<CarVariantColor> VariantColors { get; set; } = new List<CarVariantColor>();
        public ICollection<CarImage> Images { get; set; } = new List<CarImage>();
    }
}
