using Microsoft.AspNetCore.Http;
using SalehApplication1.Models.Enums;

namespace SalehApplication1.Models.Dto
{
    public class CreateCarVariantDto
    {
        // Model/Variant basics
        public int BrandId { get; set; }
        public string ModelNameEn { get; set; } = "";
        public string? ModelNameAr { get; set; }   // translate if missing
        public int Year { get; set; }


        // Variant
        public string VariantNameEn { get; set; } = "";
        public string? VariantNameAr { get; set; } // translate if missing

        public decimal Price { get; set; }
        public decimal? DiscountedPrice { get; set; }
        public AvailabilityStatus AvailabilityStatus { get; set; } = AvailabilityStatus.Available;

        // Engine
        public double DisplacementLiters { get; set; }
        public string EngineType { get; set; } = "";
        public string EngineSystem { get; set; } = "";
        public string ValveTrain { get; set; } = "";
        public int MaximumPowerHp { get; set; }
        public int TorqueNewton { get; set; }
        public double FuelEconomyKml { get; set; }
        public string FuelType { get; set; } = "";

        // Transmission
        public string TransmissionType { get; set; } = "";
        public string DriveType { get; set; } = "";

        // Measurements
        public int LengthMm { get; set; }
        public int WidthMm { get; set; }
        public int HeightMm { get; set; }
        public int WheelbaseMm { get; set; }
        public int GroundClearanceMm { get; set; }
        public int TrunkCapacityLiters { get; set; }
        public int WheelSizeInches { get; set; }

        // Associations
        public List<int> FeatureIds { get; set; } = new();
        public List<int> ColorIds { get; set; } = new();
        public int? DefaultColorId { get; set; }

        // Images (multipart)
        public List<IFormFile>? Images { get; set; }
        public List<string>? ImageAltTextEn { get; set; }
        public List<string>? ImageAltTextAr { get; set; }

        public List<ImageType>? ImageTypes { get; set; }
    }
}
