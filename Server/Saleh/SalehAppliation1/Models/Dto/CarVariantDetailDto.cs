using SalehApplication1.Models.Enums;

namespace SalehApplication1.Models.Dto
{
    public class CarVariantDetailDto
    {
        public int Id { get; set; }
        public string VariantNameEn { get; set; } = "";
        public string VariantNameAr { get; set; } = "";
        public decimal Price { get; set; }
        public decimal? DiscountedPrice { get; set; }
        public AvailabilityStatus AvailabilityStatus { get; set; }
        
        // Model Information
        public CarModelDto Model { get; set; } = null!;
        
        // Specifications
        public EngineSpecificationDto? Engine { get; set; }
        public TransmissionSpecificationDto? Transmission { get; set; }
        public MeasurementDto? Measurement { get; set; }
        
        // Images grouped by type
        public List<CarImageDto> CarCardImages { get; set; } = new List<CarImageDto>();
        public List<CarImageDto> MainImages { get; set; } = new List<CarImageDto>();
        public List<CarImageDto> InteriorImages { get; set; } = new List<CarImageDto>();
        public List<CarImageDto> ExteriorImages { get; set; } = new List<CarImageDto>();
        
        // Features and Colors
        public List<CarVariantFeatureDto> Features { get; set; } = new List<CarVariantFeatureDto>();
        public List<CarVariantColorDto> Colors { get; set; } = new List<CarVariantColorDto>();
    }

    public class CarModelDto
    {
        public int Id { get; set; }
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
        public int Year { get; set; }
        public CarBrandDto Brand { get; set; } = null!;
    }

    public class CarBrandDto
    {
        public int Id { get; set; }
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
    }

    public class EngineSpecificationDto
    {
        public int Id { get; set; }
        public double DisplacementLiters { get; set; }
        public string EngineType { get; set; } = "";
        public string EngineSystem { get; set; } = "";
        public string ValveTrain { get; set; } = "";
        public int MaximumPowerHp { get; set; }
        public int TorqueNewton { get; set; }
        public double FuelEconomyKml { get; set; }
        public string FuelType { get; set; } = "";
    }

    public class TransmissionSpecificationDto
    {
        public int Id { get; set; }
        public string TransmissionType { get; set; } = "";
        public string DriveType { get; set; } = "";
    }

    public class MeasurementDto
    {
        public int Id { get; set; }
        public int LengthMm { get; set; }
        public int WidthMm { get; set; }
        public int HeightMm { get; set; }
        public int WheelbaseMm { get; set; }
        public int GroundClearanceMm { get; set; }
        public int TrunkCapacityLiters { get; set; }
        public int WheelSizeInches { get; set; }
    }

    public class CarImageDto
    {
        public int Id { get; set; }
        public string ImageUrl { get; set; } = "";
        public ImageType ImageType { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsPrimary { get; set; }
        public string AltTextEn { get; set; } = "";
        public string AltTextAr { get; set; } = "";
        public int? ColorId { get; set; }
    }

    public class CarVariantFeatureDto
    {
        public int FeatureId { get; set; }
        public AvailabilityStatus AvailabilityStatus { get; set; }
        public FeatureDto Feature { get; set; } = null!;
    }

    public class FeatureDto
    {
        public int Id { get; set; }
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
    }

    public class CarVariantColorDto
    {
        public int ColorId { get; set; }
        public CarColorDto Color { get; set; } = null!;
    }

    public class CarColorDto
    {
        public int Id { get; set; }
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
        public string HexCode { get; set; } = "";
    }
}
