namespace SalehApplication1.Models
{
    public class CarModel
    {
        public int Id { get; set; }
        public int BrandId { get; set; }           // FK -> CarBrand
        public string NameEn { get; set; } = "";
        public string NameAr { get; set; } = "";
        public int Year { get; set; }

        public CarBrand Brand { get; set; } = null!;
        public ICollection<CarVariant> Variants { get; set; } = new List<CarVariant>();
    }
}
