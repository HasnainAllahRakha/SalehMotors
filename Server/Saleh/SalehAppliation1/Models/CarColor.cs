namespace SalehApplication1.Models
{
    public class CarColor
    {
        public int Id { get; set; }
        public string ColorNameEn { get; set; } = "";
        public string ColorNameAr { get; set; } = "";
        public string HexCode { get; set; } = "#FFFFFF";
        public string ColorType { get; set; } = "exterior"; // exterior/interior
    }
}
