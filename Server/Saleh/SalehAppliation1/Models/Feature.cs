namespace SalehApplication1.Models
{
    public class Feature
    {
        public int Id { get; set; }
        public int CategoryId { get; set; }//Foreign key to FeatureCategory.Id.
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";

        public FeatureCategory Category { get; set; } = null!;
        public ICollection<CarVariantFeature> CarVariantFeatures { get; set; } = new List<CarVariantFeature>();
    }
}
