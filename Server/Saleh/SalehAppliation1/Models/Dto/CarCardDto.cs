using SalehApplication1.Models.Enums;

namespace SalehApplication1.Models.Dto
{
    public class CarCardDto
    {
        public int Id { get; set; }
        public string CarCardImageUrl { get; set; } = "";
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
        public int Year { get; set; }
        public string VariantNameEn { get; set; } = "";
        public string VariantNameAr { get; set; } = "";
        public decimal Price { get; set; }
        public AvailabilityStatus AvailabilityStatus { get; set; }
        public double DisplacementLiters { get; set; }
        public double FuelEconomyKml { get; set; }
        public string TransmissionType { get; set; } = "";
        public int WheelSizeInches { get; set; }
    }
}
