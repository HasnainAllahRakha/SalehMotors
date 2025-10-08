namespace SalehApplication1.Models
{
    public class TransmissionSpecification
    {
        public int Id { get; set; }
        public int VariantId { get; set; }
        public string TransmissionType { get; set; } = ""; // "Automatic"
        public string DriveType { get; set; } = "";        // "FWD", "RWD", "AWD"

        public CarVariant Variant { get; set; } = null!;
    }
}
