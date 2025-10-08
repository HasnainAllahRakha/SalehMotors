using Microsoft.EntityFrameworkCore;
using SalehApplication1.Data;
using SalehApplication1.Models;
using SalehApplication1.Models.Dto;
using SalehApplication1.Services;
using SalehApplication1.Models.Enums;

namespace SalehApplication1.Services
{
    public class CarCatalogService
    {
        private readonly AppDbContext _db;
        private readonly TranslatorService _translator;
        private readonly CloudinaryService _cloudinary;


        //Constructor that will be injected via program.cs dependecy injection
        public CarCatalogService(AppDbContext db, TranslatorService translator, CloudinaryService cloudinary)
        {
            _db = db;
            _translator = translator;
            _cloudinary = cloudinary;
        }

        // Translate helper: if ar missing, translate en -> ar; if en missing, translate ar -> en
        //EnsureBiTextAsync is method name(custom)
        //string ? en/ string ? ar can be either a text value or null due to ?
        private async Task<(string en, string ar)> EnsureBiTextAsync(string? en, string? ar)
        {
            string ten = en ?? "";// If en is empty replace with ""
            string tar = ar ?? "";
            if (string.IsNullOrWhiteSpace(ten) && string.IsNullOrWhiteSpace(tar))
                throw new ArgumentException("At least one language value must be provided.");

            if (string.IsNullOrWhiteSpace(tar) && !string.IsNullOrWhiteSpace(ten))
                tar = await _translator.TranslateTextAsync(ten, "ar", "en");

            if (string.IsNullOrWhiteSpace(ten) && !string.IsNullOrWhiteSpace(tar))
                ten = await _translator.TranslateTextAsync(tar, "en", "ar");

            return (ten, tar);//returning a tuple
        }


        //The main/major method of this class with name CreateVariantAtomicAsync that takes a custom DTO object
        //CancellationToken(Explanation in file) Allow client user to close request 
        // 👉 Create a Car Variant in the database with all its details (model, specs, features, colors, images).
        // 👉 Do this inside one database transaction (atomic = either all succeeds or all fails).
        // 👉 If something goes wrong, rollback database changes and clean up uploaded images from Cloudinary.
        public async Task<CarVariant> CreateVariantAtomicAsync(CreateCarVariantDto dto, CancellationToken ct = default)
        {
            // Keep list of Cloudinary uploads to clean up on failure this will keep storing the 
            //We’ll push each Cloudinary PublicId here after upload so we can delete them if anything fails later.
            var uploadedPublicIds = new List<string>();

            using var tx = await _db.Database.BeginTransactionAsync(ct);
            //We start a database transaction so all changes are grouped together.
            //Above is bit complex here _db is object which is of type Dbcontext which is accesing a property Database which has type of 
            //DatabaseFacade(another class which gives us more power to control transaction like commit/rollback(using BeginTransactionAsync )) the Property Database returns us facade object
            //Now BeginTransactionAsync is function of faacde class that actually gives us the power
            try
            {
                // 1) Ensure Model (translate names if needed)
                var (modelEn, modelAr) = await EnsureBiTextAsync(dto.ModelNameEn, dto.ModelNameAr);//Tuple deconstructing


                //FirstOrDefaultAsync This is an Entity Framework Core LINQ extension method. It translates your C# LINQ query into SQL.
                //So in plain English:"Go to the CarModels table, find the first car model that matches the given BrandId, English Name, and Year. If found, return it as a CarModel object; otherwise, return null."
                var model = await _db.CarModels
                    .FirstOrDefaultAsync(m => m.BrandId == dto.BrandId && m.NameEn == modelEn && m.Year == dto.Year, ct);

                if (model == null)
                {
                    // Validate brand exists
                    //AnyAsync is an Entity Framework Core method.It checks if any record exists in the database that matches the condition you give it.
                    //Does there exist at least one CarBrand with Id = 5?
                    //This code checks if a car brand exists in the database with the given ID.If found → continue.If not found → stop and throw an error.
                    var brandExists = await _db.CarBrands.AnyAsync(b => b.Id == dto.BrandId, ct);
                    //InvalidOperationException is a built-in exception type in .NET. It usually means “you tried to do something invalid or inconsistent”.
                    if (!brandExists) throw new InvalidOperationException("Brand not found.");

                    model = new CarModel
                    {
                        BrandId = dto.BrandId,
                        NameEn = modelEn,
                        NameAr = modelAr,
                        Year = dto.Year
                    };
                    _db.CarModels.Add(model);
                    await _db.SaveChangesAsync(ct);
                }

                // 2) Create Variant (translate if needed)
                var (varEn, varAr) = await EnsureBiTextAsync(dto.VariantNameEn, dto.VariantNameAr);

                var variant = new CarVariant
                {
                    ModelId = model.Id,
                    VariantNameEn = varEn,
                    VariantNameAr = varAr,
                    Price = dto.Price,
                    DiscountedPrice = dto.DiscountedPrice,
                    AvailabilityStatus = dto.AvailabilityStatus,
                };

                //Hey Entity Framework, I have a new record (object) I want to put in the CarVariants table."But ⚠️ it does NOT immediately insert it into the database.
                //Instead, EF tracks this new object and marks it with the state "Added".
                //The object is just sitting in memory, waiting for the final command to be executed.
                _db.CarVariants.Add(variant);
                await _db.SaveChangesAsync(ct);

                // 3) Specs
                var engine = new EngineSpecification
                {
                    VariantId = variant.Id,
                    DisplacementLiters = dto.DisplacementLiters,
                    EngineType = dto.EngineType,
                    EngineSystem = dto.EngineSystem,
                    ValveTrain = dto.ValveTrain,
                    MaximumPowerHp = dto.MaximumPowerHp,
                    TorqueNewton = dto.TorqueNewton,
                    FuelEconomyKml = dto.FuelEconomyKml,
                    FuelType = dto.FuelType
                };
                _db.EngineSpecifications.Add(engine);

                var trans = new TransmissionSpecification
                {
                    VariantId = variant.Id,
                    TransmissionType = dto.TransmissionType,
                    DriveType = dto.DriveType
                };
                _db.TransmissionSpecifications.Add(trans);

                var meas = new Measurement
                {
                    VariantId = variant.Id,
                    LengthMm = dto.LengthMm,
                    WidthMm = dto.WidthMm,
                    HeightMm = dto.HeightMm,
                    WheelbaseMm = dto.WheelbaseMm,
                    GroundClearanceMm = dto.GroundClearanceMm,
                    TrunkCapacityLiters = dto.TrunkCapacityLiters,
                    WheelSizeInches = dto.WheelSizeInches
                };
                _db.Measurements.Add(meas);

                await _db.SaveChangesAsync(ct);

                // 4) Features (must exist already)
                if (dto.FeatureIds?.Count > 0)
                {
                    var existing = await _db.Features
                        .Where(f => dto.FeatureIds.Contains(f.Id))
                        .Select(f => f.Id)
                        .ToListAsync(ct);

                    foreach (var fid in existing)
                    {
                        _db.CarVariantFeatures.Add(new CarVariantFeature
                        {
                            VariantId = variant.Id,
                            FeatureId = fid,
                            AvailabilityStatus = Models.Enums.AvailabilityStatus.Available
                        });
                    }
                    await _db.SaveChangesAsync(ct);
                }

                // 5) Colors (must exist already)
                if (dto.ColorIds?.Count > 0)
                {
                    foreach (var cid in dto.ColorIds.Distinct())
                    {
                        _db.CarVariantColors.Add(new CarVariantColor
                        {
                            VariantId = variant.Id,
                            ColorId = cid,
                            IsDefault = dto.DefaultColorId.HasValue && dto.DefaultColorId.Value == cid
                        });
                    }
                    await _db.SaveChangesAsync(ct);
                }

                // 6) Images → Cloudinary
                if (dto.Images != null && dto.Images.Count > 0)
                {
                    for (int i = 0; i < dto.Images.Count; i++)
                    {
                        var img = dto.Images[i];
                        var upload = await _cloudinary.UploadImageAsync(img);
                        if (upload == null || upload.SecureUrl == null)
                            throw new InvalidOperationException("Image upload failed.");

                        uploadedPublicIds.Add(upload.PublicId);

                        string altEn = dto.ImageAltTextEn != null && dto.ImageAltTextEn.Count > i ? dto.ImageAltTextEn[i] : "";
                        string altAr = dto.ImageAltTextAr != null && dto.ImageAltTextAr.Count > i ? dto.ImageAltTextAr[i] : "";

                        (altEn, altAr) = await EnsureBiTextAsync(
                            string.IsNullOrWhiteSpace(altEn) ? upload.OriginalFilename : altEn,
                            altAr
                        );

                        _db.CarImages.Add(new CarImage
                        {
                            VariantId = variant.Id,
                            ImageUrl = upload.SecureUrl.ToString(),
                            ImagePublicId = upload.PublicId,
                            ImageType = ImageType.ExteriorImage, // Default to exterior, can be updated based on DTO
                            DisplayOrder = i + 1,
                            IsPrimary = i == 0,
                            AltTextEn = altEn,
                            AltTextAr = altAr
                        });
                    }
                    await _db.SaveChangesAsync(ct);
                }

                await tx.CommitAsync(ct);
                return variant;
            }
            catch
            {
                await tx.RollbackAsync(ct);
                //It tells the database: "Cancel everything I did in this transaction, restore the database to the state before I started."
                //So if you added rows, updated values, or deleted something inside the transaction, all of that gets discarded.

                // Cleanup any uploaded Cloudinary images
                foreach (var pid in uploadedPublicIds)
                {
                    try { await _cloudinary.DeleteImageAsync(pid); } catch { /* swallow */ }
                }
                throw;
            }
        }
    }
}






// Step 1 – Start transaction
// using var tx = await _db.Database.BeginTransactionAsync(ct);


// We start a database transaction so all changes are grouped together.

// Step 2 – Ensure the car model exists
// var (modelEn, modelAr) = await EnsureBiTextAsync(dto.ModelNameEn, dto.ModelNameAr);
// var model = await _db.CarModels.FirstOrDefaultAsync(m => m.BrandId == dto.BrandId && m.NameEn == modelEn && m.Year == dto.Year, ct);


// Translate model name if needed (English/Arabic).

// Check if the car model already exists in DB for this brand and year.

// 👉 If the model does not exist:

// Check if the brand exists (throw error if not).

// Create a new CarModel and save it.

// Step 3 – Create the variant itself
// var (varEn, varAr) = await EnsureBiTextAsync(dto.VariantNameEn, dto.VariantNameAr);
// var variant = new CarVariant { ... };
// _db.CarVariants.Add(variant);
// await _db.SaveChangesAsync(ct);


// Translate variant name.

// Create a new CarVariant record (price, availability, etc).

// Save it so it gets an Id (needed for relationships).

// Step 4 – Add specifications
// _db.EngineSpecifications.Add(new EngineSpecification { ... });
// _db.TransmissionSpecifications.Add(new TransmissionSpecification { ... });
// _db.Measurements.Add(new Measurement { ... });
// await _db.SaveChangesAsync(ct);


// Add engine specs (engine type, power, torque, etc).

// Add transmission specs (manual/auto, drive type).

// Add measurements (length, width, wheelbase, etc).

// Save all to DB.

// Step 5 – Add features
// if (dto.FeatureIds?.Count > 0) {
//    var existing = await _db.Features.Where(f => dto.FeatureIds.Contains(f.Id)).Select(f => f.Id).ToListAsync(ct);
//    foreach (var fid in existing) {
//        _db.CarVariantFeatures.Add(new CarVariantFeature { ... });
//    }
//    await _db.SaveChangesAsync(ct);
// }


// Check which features exist in DB.

// For each, link it to the variant (like “this car has Sunroof, ABS, etc”).

// Save.

// Step 6 – Add colors
// if (dto.ColorIds?.Count > 0) {
//    foreach (var cid in dto.ColorIds.Distinct()) {
//        _db.CarVariantColors.Add(new CarVariantColor { ... });
//    }
//    await _db.SaveChangesAsync(ct);
// }


// Assign available colors to the variant.

// Mark which one is the default color.

// Step 7 – Upload and save images
// if (dto.Images != null && dto.Images.Count > 0) {
//    for (int i = 0; i < dto.Images.Count; i++) {
//        var upload = await _cloudinary.UploadImageAsync(img);
//        if (upload == null || upload.SecureUrl == null)
//            throw new InvalidOperationException("Image upload failed.");
//        uploadedPublicIds.Add(upload.PublicId);
//        _db.CarImages.Add(new CarImage { ... });
//    }
//    await _db.SaveChangesAsync(ct);
// }


// Upload each image to Cloudinary.

// If upload fails → throw error.

// Keep track of uploaded IDs in case we need to delete them later.

// Save image info (URL, alt text, primary image, etc) in DB.

// Step 8 – Commit transaction
// await tx.CommitAsync(ct);
// return variant;


// If everything succeeded → commit transaction (make DB changes permanent).

// Return the created variant.

// Step 9 – Rollback on failure
// catch {
//    await tx.RollbackAsync(ct);
//    foreach (var pid in uploadedPublicIds) {
//        try { await _cloudinary.DeleteImageAsync(pid); } catch { }
//    }
//    throw;
// }


// If any step fails → rollback DB changes.

// Delete any uploaded Cloudinary images to avoid orphaned data.

// Re-throw the error.

// ✅ In plain English:
// This function makes sure a car variant is fully created with its model, specs, features, colors, and images. If any step fails, it cancels everything (database + images) so we don’t end up with half-broken data.
