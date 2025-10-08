using SalehApplication1.Models.Enums;

namespace SalehApplication1.Models
{
    public class CarImage
    {
        public int Id { get; set; }
        public int VariantId { get; set; }
        public int? ColorId { get; set; }         // optional: image may be tied to a color
        public string ImageUrl { get; set; } = "";
        public string ImagePublicId { get; set; } = "";
        
        public ImageType ImageType { get; set; } = ImageType.ExteriorImage;
        
        public int DisplayOrder { get; set; } = 1;
        public bool IsPrimary { get; set; } = false;
        public string AltTextEn { get; set; } = "";
        public string AltTextAr { get; set; } = "";

        // Navigation properties
        public CarVariant Variant { get; set; } = null!;
        public CarColor? Color { get; set; }
    }
}
