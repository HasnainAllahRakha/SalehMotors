using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SalehApplication1.Data;
using SalehApplication1.Models.Dto;
using SalehApplication1.Models.Enums;
using SalehApplication1.Services;

namespace SalehApplication1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CarVariantsController : ControllerBase
    {
        private readonly CarCatalogService _catalog;
        private readonly AppDbContext _db;

        public CarVariantsController(CarCatalogService catalog, AppDbContext db)
        {
            _catalog = catalog;
            _db = db;
        }

        [HttpGet]
        public async Task<ActionResult<PaginatedResponse<CarCardDto>>> GetCarCards(
            [FromQuery] int page = 1, 
            [FromQuery] int pageSize = 10, 
            CancellationToken ct = default)
        {
            if (page < 1) page = 1;
            if (pageSize < 1 || pageSize > 50) pageSize = 10;

            var query = _db.CarVariants
                .Include(v => v.Model).ThenInclude(m => m.Brand)
                .Include(v => v.Engine)
                .Include(v => v.Transmission)
                .Include(v => v.Measurement)
                .Include(v => v.Images.Where(img => img.ImageType == ImageType.CarCardImage))
                .AsQueryable();

            var totalCount = await query.CountAsync(ct);
            var totalPages = (int)Math.Ceiling((double)totalCount / pageSize);

            var variants = await query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(v => new CarCardDto
                {
                    Id = v.Id,
                    CarCardImageUrl = v.Images
                        .Where(img => img.ImageType == ImageType.CarCardImage)
                        .OrderBy(img => img.DisplayOrder)
                        .Select(img => img.ImageUrl)
                        .FirstOrDefault() ?? "",
                    NameEn = v.Model.NameEn,
                    NameAr = v.Model.NameAr,
                    Year = v.Model.Year,
                    VariantNameEn = v.VariantNameEn,
                    VariantNameAr = v.VariantNameAr,
                    Price = v.Price,
                    AvailabilityStatus = v.AvailabilityStatus,
                    DisplacementLiters = v.Engine != null ? v.Engine.DisplacementLiters : 0,
                    FuelEconomyKml = v.Engine != null ? v.Engine.FuelEconomyKml : 0,
                    TransmissionType = v.Transmission != null ? v.Transmission.TransmissionType : "",
                    WheelSizeInches = v.Measurement != null ? v.Measurement.WheelSizeInches : 0
                })
                .ToListAsync(ct);

            var response = new PaginatedResponse<CarCardDto>
            {
                Data = variants,
                CurrentPage = page,
                PageSize = pageSize,
                TotalCount = totalCount,
                TotalPages = totalPages,
                HasNextPage = page < totalPages,
                HasPreviousPage = page > 1
            };

            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CarVariantDetailDto>> GetCarVariantDetail(int id, CancellationToken ct)
        {
            var variant = await _db.CarVariants
                .Include(v => v.Model).ThenInclude(m => m.Brand)
                .Include(v => v.Engine)
                .Include(v => v.Transmission)
                .Include(v => v.Measurement)
                .Include(v => v.Images)
                .Include(v => v.VariantColors).ThenInclude(vc => vc.Color)
                .Include(v => v.VariantFeatures).ThenInclude(vf => vf.Feature)
                .FirstOrDefaultAsync(v => v.Id == id, ct);

            if (variant == null)
            {
                return NotFound($"Car variant with ID {id} not found.");
            }

            var result = new CarVariantDetailDto
            {
                Id = variant.Id,
                VariantNameEn = variant.VariantNameEn,
                VariantNameAr = variant.VariantNameAr,
                Price = variant.Price,
                DiscountedPrice = variant.DiscountedPrice,
                AvailabilityStatus = variant.AvailabilityStatus,
                Model = new CarModelDto
                {
                    Id = variant.Model.Id,
                    NameEn = variant.Model.NameEn,
                    NameAr = variant.Model.NameAr,
                    Year = variant.Model.Year,
                    Brand = new CarBrandDto
                    {
                        Id = variant.Model.Brand.Id,
                        NameEn = variant.Model.Brand.LabelEn,
                        NameAr = variant.Model.Brand.LabelAr
                    }
                },
                Engine = variant.Engine != null ? new EngineSpecificationDto
                {
                    Id = variant.Engine.Id,
                    DisplacementLiters = variant.Engine.DisplacementLiters,
                    EngineType = variant.Engine.EngineType,
                    EngineSystem = variant.Engine.EngineSystem,
                    ValveTrain = variant.Engine.ValveTrain,
                    MaximumPowerHp = variant.Engine.MaximumPowerHp,
                    TorqueNewton = variant.Engine.TorqueNewton,
                    FuelEconomyKml = variant.Engine.FuelEconomyKml,
                    FuelType = variant.Engine.FuelType
                } : null,
                Transmission = variant.Transmission != null ? new TransmissionSpecificationDto
                {
                    Id = variant.Transmission.Id,
                    TransmissionType = variant.Transmission.TransmissionType,
                    DriveType = variant.Transmission.DriveType
                } : null,
                Measurement = variant.Measurement != null ? new MeasurementDto
                {
                    Id = variant.Measurement.Id,
                    LengthMm = variant.Measurement.LengthMm,
                    WidthMm = variant.Measurement.WidthMm,
                    HeightMm = variant.Measurement.HeightMm,
                    WheelbaseMm = variant.Measurement.WheelbaseMm,
                    GroundClearanceMm = variant.Measurement.GroundClearanceMm,
                    TrunkCapacityLiters = variant.Measurement.TrunkCapacityLiters,
                    WheelSizeInches = variant.Measurement.WheelSizeInches
                } : null,
                CarCardImages = variant.Images
                    .Where(img => img.ImageType == ImageType.CarCardImage)
                    .OrderBy(img => img.DisplayOrder)
                    .Select(img => new CarImageDto
                    {
                        Id = img.Id,
                        ImageUrl = img.ImageUrl,
                        ImageType = img.ImageType,
                        DisplayOrder = img.DisplayOrder,
                        IsPrimary = img.IsPrimary,
                        AltTextEn = img.AltTextEn,
                        AltTextAr = img.AltTextAr,
                        ColorId = img.ColorId
                    }).ToList(),
                MainImages = variant.Images
                    .Where(img => img.ImageType == ImageType.MainImage)
                    .OrderBy(img => img.DisplayOrder)
                    .Select(img => new CarImageDto
                    {
                        Id = img.Id,
                        ImageUrl = img.ImageUrl,
                        ImageType = img.ImageType,
                        DisplayOrder = img.DisplayOrder,
                        IsPrimary = img.IsPrimary,
                        AltTextEn = img.AltTextEn,
                        AltTextAr = img.AltTextAr,
                        ColorId = img.ColorId
                    }).ToList(),
                InteriorImages = variant.Images
                    .Where(img => img.ImageType == ImageType.InteriorImage)
                    .OrderBy(img => img.DisplayOrder)
                    .Select(img => new CarImageDto
                    {
                        Id = img.Id,
                        ImageUrl = img.ImageUrl,
                        ImageType = img.ImageType,
                        DisplayOrder = img.DisplayOrder,
                        IsPrimary = img.IsPrimary,
                        AltTextEn = img.AltTextEn,
                        AltTextAr = img.AltTextAr,
                        ColorId = img.ColorId
                    }).ToList(),
                ExteriorImages = variant.Images
                    .Where(img => img.ImageType == ImageType.ExteriorImage)
                    .OrderBy(img => img.DisplayOrder)
                    .Select(img => new CarImageDto
                    {
                        Id = img.Id,
                        ImageUrl = img.ImageUrl,
                        ImageType = img.ImageType,
                        DisplayOrder = img.DisplayOrder,
                        IsPrimary = img.IsPrimary,
                        AltTextEn = img.AltTextEn,
                        AltTextAr = img.AltTextAr,
                        ColorId = img.ColorId
                    }).ToList(),
                Features = variant.VariantFeatures.Select(vf => new CarVariantFeatureDto
                {
                    FeatureId = vf.FeatureId,
                    AvailabilityStatus = vf.AvailabilityStatus,
                    Feature = new FeatureDto
                    {
                        Id = vf.Feature.Id,
                        NameEn = vf.Feature.NameEn,
                        NameAr = vf.Feature.NameAr
                    }
                }).ToList(),
                Colors = variant.VariantColors.Select(vc => new CarVariantColorDto
                {
                    ColorId = vc.ColorId,
                    Color = new CarColorDto
                    {
                        Id = vc.Color.Id,
                        NameEn = vc.Color.ColorNameEn,
                        NameAr = vc.Color.ColorNameAr,
                        HexCode = vc.Color.HexCode
                    }
                }).ToList()
            };

            return Ok(result);
        }

        // Create a full variant (multipart/form-data)
        [HttpPost]
        public async Task<IActionResult> Create([FromForm] CreateCarVariantDto dto, CancellationToken ct)
        {
            var variant = await _catalog.CreateVariantAtomicAsync(dto, ct);

            // Eager-load to return a richer object if you want
            var result = await _db.CarVariants
                .Include(v => v.Model).ThenInclude(m => m.Brand)
                .Include(v => v.Engine)
                .Include(v => v.Transmission)
                .Include(v => v.Measurement)
                .Include(v => v.Images)
                .Include(v => v.VariantColors).ThenInclude(vc => vc.Color)
                .Include(v => v.VariantFeatures).ThenInclude(vf => vf.Feature)
                .FirstAsync(v => v.Id == variant.Id, ct);

            return Ok(result);
        }
    }
}
