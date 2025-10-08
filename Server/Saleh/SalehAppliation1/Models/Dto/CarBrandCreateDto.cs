using Microsoft.AspNetCore.Http;

namespace SalehApplication1.Models.Dto
{
    public class CarBrandCreateDto
    {
        public string? LabelEn { get; set; }
        public string? LabelAr { get; set; }
        public IFormFile? Image { get; set; }
    }
}
