using Microsoft.AspNetCore.Mvc;
using SalehApplication1.Data;
using SalehApplication1.Models;
using SalehApplication1.Models.Dto;
using SalehApplication1.Services;
using Microsoft.EntityFrameworkCore;

namespace SalehApplication1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CarBrandController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly CloudinaryService _cloudinaryService;
        private readonly TranslatorService _translatorService;

        public CarBrandController(AppDbContext context, CloudinaryService cloudinaryService, TranslatorService translatorService)
        {
            _context = context;
            _cloudinaryService = cloudinaryService;
            _translatorService = translatorService;
        }

        // POST: api/CarBrand
        [HttpPost]
        public async Task<IActionResult> AddCarBrand([FromForm] CarBrandCreateDto dto)//You're telling ASP.NET Core to bind incoming data from a form submission — specifically, multipart/form-data (like file uploads via <form enctype="multipart/form-data">).
                                                                                      //Without [FromForm], ASP.NET tries to bind from the request body as JSON by default (i.e., [FromBody]). But file uploads can't be handled that way.
                                                                                      // A general interface that represents any kind of HTTP result. It doesn't specify the type of data you're returning.
        {
            if (dto.Image == null || dto.Image.Length == 0)
                return BadRequest("Image is required.");

            // Upload logo to Cloudinary
            var uploadResult = await _cloudinaryService.UploadImageAsync(dto.Image);
            if (uploadResult == null)
                return StatusCode(500, "Image upload failed.");

            // Translate if missing
            string labelEn = dto.LabelEn;
            string labelAr = dto.LabelAr;

            if (string.IsNullOrWhiteSpace(labelAr))
                labelAr = await _translatorService.TranslateTextAsync(labelEn, "ar", "en");

            if (string.IsNullOrWhiteSpace(labelEn))
                labelEn = await _translatorService.TranslateTextAsync(labelAr, "ar", "en");

            var brand = new CarBrand
            {
                LabelEn = labelEn,
                LabelAr = labelAr,
                LogoUrl = uploadResult.SecureUrl.ToString(),
                LogoPublicId = uploadResult.PublicId
            };

            _context.CarBrands.Add(brand);
            await _context.SaveChangesAsync();

            return Ok(brand);
        }

        // PUT: api/CarBrand/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCarBrand(int id, [FromForm] CarBrandCreateDto dto)
        {
            var brand = await _context.CarBrands.FindAsync(id);
            if (brand == null)
                return NotFound();

            // Replace image if new one provided
            if (dto.Image != null && dto.Image.Length > 0)
            {
                // Delete old image
                if (!string.IsNullOrEmpty(brand.LogoPublicId))
                    await _cloudinaryService.DeleteImageAsync(brand.LogoPublicId);

                // Upload new image
                var uploadResult = await _cloudinaryService.UploadImageAsync(dto.Image);
                if (uploadResult != null)
                {
                    brand.LogoUrl = uploadResult.SecureUrl.ToString();
                    brand.LogoPublicId = uploadResult.PublicId;
                }
            }

            // Translate if needed
            if (!string.IsNullOrWhiteSpace(dto.LabelEn))
                brand.LabelEn = dto.LabelEn;

            if (!string.IsNullOrWhiteSpace(dto.LabelAr))
                brand.LabelAr = dto.LabelAr;

            if (string.IsNullOrWhiteSpace(brand.LabelAr))
                brand.LabelAr = await _translatorService.TranslateTextAsync(brand.LabelEn, "en", "ar");

            if (string.IsNullOrWhiteSpace(brand.LabelEn))
                brand.LabelEn = await _translatorService.TranslateTextAsync(brand.LabelAr, "ar", "en");

            await _context.SaveChangesAsync();
            return Ok(brand);
        }

        // DELETE: api/CarBrand/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCarBrand(int id)
        {
            var brand = await _context.CarBrands.FindAsync(id);
            if (brand == null)
                return NotFound();

            if (!string.IsNullOrEmpty(brand.LogoPublicId))
                await _cloudinaryService.DeleteImageAsync(brand.LogoPublicId);

            _context.CarBrands.Remove(brand);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Car brand deleted." });
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var brands = await _context.CarBrands.ToListAsync();
            return Ok(brands);
        }

    }
}
