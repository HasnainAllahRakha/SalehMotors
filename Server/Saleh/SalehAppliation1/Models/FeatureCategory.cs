namespace SalehApplication1.Models
{
    public class FeatureCategory
    {
        public int Id { get; set; }
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
        public int DisplayOrder { get; set; }

        public ICollection<Feature> Features { get; set; } = new List<Feature>();
        // ICollection<Feature> means:
        // This property will hold a collection (list, set, etc.) of Feature objects.
        // In other words, one FeatureCategory can have many Features.
        // This is called a navigation property in Entity Framework (EF).
        // It tells EF:
        // "A FeatureCategory has many Features linked to it."
        // = new List<Feature>();
        // This is the default initialization.
        // Without this, Features would start as null, and you’d get a NullReferenceException when trying to add items.
        // By initializing with new List<Feature>(), you make sure that Features is ready to use immediately.
        // 👉 "Each FeatureCategory can have many Features. When you create a FeatureCategory, its Features collection starts as an empty list, so you can safely add items."
    }
}
