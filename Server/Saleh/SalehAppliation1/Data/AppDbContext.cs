
//DbContext in EF Core maps your C# classes (entities) to database tables.
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using SalehApplication1.Models;
using SalehApplication1.Models.Enums;


namespace SalehApplication1.Data;

public class AppDbContext : IdentityDbContext<ApplicationUser>//"I want to use ASP.NET Identity with my custom user class ApplicationUser instead of the default IdentityUser.
{

    //     This is a constructor for your class AppDbContext, which inherits from DbContext (a base class from Entity Framework Core).
    // It’s how Entity Framework gets the configuration to connect to your database.
    // DbContextOptions<T> is a special EF Core class that holds the database connection settings like:
    // Which database provider (SQL Server, PostgreSQL, etc.)
    // Connection string
    // Lazy loading, logging, etc.
    //     : base(options)
    // This part calls the constructor of the parent class DbContext.
    // "When someone creates an AppDbContext, give the same options to the base DbContext so it can connect to the database."
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products => Set<Product>();
    public DbSet<CarBrand> CarBrands => Set<CarBrand>();

     public DbSet<FeatureCategory> FeatureCategories => Set<FeatureCategory>();
    public DbSet<Feature> Features => Set<Feature>();
    public DbSet<CarModel> CarModels => Set<CarModel>();
    public DbSet<CarVariant> CarVariants => Set<CarVariant>();
    public DbSet<EngineSpecification> EngineSpecifications => Set<EngineSpecification>();
    public DbSet<TransmissionSpecification> TransmissionSpecifications => Set<TransmissionSpecification>();
    public DbSet<Measurement> Measurements => Set<Measurement>();
    public DbSet<CarColor> CarColors => Set<CarColor>();
    public DbSet<CarVariantColor> CarVariantColors => Set<CarVariantColor>();
    public DbSet<CarVariantFeature> CarVariantFeatures => Set<CarVariantFeature>();
    public DbSet<CarImage> CarImages => Set<CarImage>();


    protected override void OnModelCreating(ModelBuilder b)
//protected
// This method is part of your DbContext’s internal setup. It’s not meant to be called by outside code—only EF Core (and classes that inherit from your context) should call/override it. Hence protected, not public.
// override
// DbContext already declares a virtual method named OnModelCreating. You’re overriding it to add your own mapping rules. EF calls your override during startup when it builds the model.
// void OnModelCreating(ModelBuilder b)
// EF Core passes you a ModelBuilder instance (b). Think of ModelBuilder as a schema editor. You use it to tell EF:
// which tables exist (entities),
// how they relate (keys, FKs),
// how to store certain properties (conversions),
// indexes, delete behavior, etc. 
    {
        base.OnModelCreating(b);
    //Always call base
    //This ensures any configuration in the base class (or EF libraries like Identity if you were inheriting from IdentityDbContext) still runs. It’s a safe default even when you inherit plain DbContext.



    // Fluent API “legend” (how to read the chains) below are chains
//  b.Entity<T>() → “I’m configuring the T table.”
// .Property(p => p.X) → Configure a column.
// .HasConversion<string>() → Store that property as a string in the DB.
// .HasOne(...).WithMany(...).HasForeignKey(...).OnDelete(...) → Define a relationship and its FK and delete behavior.
// .WithOne(...) → The other end of a 1-to-1.
// .HasKey(...) → Define a primary key (composite if multiple columns).

//.HasIndex(...).IsUnique(...) → Create an index(unique or not).

    // Enum as string
    b.Entity<CarVariant>()//I am configuring table CarVariant
            .Property(v => v.AvailabilityStatus)//that has property(column) AvilabiltyStatus
            .HasConversion<string>();//store it as string in db
            // You have enum properties like AvailabilityStatus.
// By default, EF stores enums as integers (0,1,2…).
// HasConversion<string>() says: store them as text (e.g., "Available"), which is easier to read in the DB.
// Trade-off: renaming enum values later affects stored text; integers are smaller/faster but less readable.

        b.Entity<CarVariantFeature>()
            .Property(vf => vf.AvailabilityStatus)
            .HasConversion<string>();

        // CarModel -> CarBrand
// What are these methods (HasOne, WithMany, etc.)?

// Yes — they are functions (actually extension methods on EF’s fluent API builder objects).
// Each returns a builder object so you can chain further calls. That’s why you see .HasOne(...).WithMany(...).HasForeignKey(...).
//         I am configuring the CarModel entity.
// Each CarModel has one Brand (via its Brand navigation property).
// That Brand can have many CarModels.
// The foreign key in CarModel is BrandId.
// If someone tries to delete a Brand that still has CarModels, block the delete (Restrict).
        b.Entity<CarModel>()
            .HasOne(m => m.Brand)//each CarModel has one CarBrand (navigation property Brand).
            .WithMany() // optional: add ICollection<CarModel> in CarBrand//the other side is “many models per brand”.//You didn’t specify a collection property on CarBrand. If you had ICollection<CarModel> Models on CarBrand, you’d write .WithMany(b => b.Models).
            .HasForeignKey(m => m.BrandId)//: the FK column on CarModel is BrandId.
            .OnDelete(DeleteBehavior.Restrict);//SQL becomes roughly
                                               // FOREIGN KEY (BrandId) REFERENCES CarBrands(Id) ON DELETE RESTRICT
                                               // → You cannot delete a brand if models exist pointing to it.
                                               // Practical effect: Trying to delete a CarBrand while related CarModel rows exist will fail.

    // CarVariant -> CarModel
    b.Entity<CarVariant>()
            .HasOne(v => v.Model)
            .WithMany(m => m.Variants)
            .HasForeignKey(v => v.ModelId)
            .OnDelete(DeleteBehavior.Cascade);

    // 1-1 specs
    //     HasOne(...).WithOne(...): true 1-to-1 relationship.
    // The dependent entity’s table (e.g., EngineSpecification) holds the FK column VariantId, which also typically acts as its PK (common 1:1 pattern).
    // Cascade delete: delete the CarVariant → its Engine/Transmission/Measurement rows are also deleted.
    b.Entity<EngineSpecification>()
            .HasOne(e => e.Variant)
            .WithOne(v => v.Engine)
            .HasForeignKey<EngineSpecification>(e => e.VariantId)
            .OnDelete(DeleteBehavior.Cascade);

    b.Entity<TransmissionSpecification>()
            .HasOne(t => t.Variant)
            .WithOne(v => v.Transmission)
            .HasForeignKey<TransmissionSpecification>(t => t.VariantId)
            .OnDelete(DeleteBehavior.Cascade);//Cascade delete: If you delete a CarModel, all its CarVariants are automatically deleted by the DB.

    b.Entity<Measurement>()
            .HasOne(m => m.Variant)
            .WithOne(v => v.Measurement)
            .HasForeignKey<Measurement>(m => m.VariantId)
            .OnDelete(DeleteBehavior.Cascade);

    // Variant-Color (composite key)
    //     You’re using an explicit join table CarVariantColor with a composite PK (VariantId, ColorId).
    // This prevents duplicates like the same color added twice to the same variant.
    // The join row points to one Variant and one Color.
    // This is many-to-many: one Variant ↔ many Colors, one Color ↔ many Variants.
    b.Entity<CarVariantColor>()
    
            .HasKey(vc => new { vc.VariantId, vc.ColorId //Composite PK ensures no duplicate (VariantId, FeatureId) rows.
});

        b.Entity<CarVariantColor>()
            .HasOne(vc => vc.Variant)
            .WithMany(v => v.VariantColors)
            .HasForeignKey(vc => vc.VariantId);

b.Entity<CarVariantColor>()
            .HasOne(vc => vc.Color)
            .WithMany()
            .HasForeignKey(vc => vc.ColorId);

// Variant-Feature (composite key)
b.Entity<CarVariantFeature>()
            .HasKey(vf => new { vf.VariantId, vf.FeatureId });

b.Entity<CarVariantFeature>()
    .HasOne(vf => vf.Variant)
    .WithMany(v => v.VariantFeatures)
    .HasForeignKey(vf => vf.VariantId);

b.Entity<CarVariantFeature>()
    .HasOne(vf => vf.Feature)
    .WithMany(f => f.CarVariantFeatures)
    .HasForeignKey(vf => vf.FeatureId);

// Indexes & uniqueness

// Indexes speed up queries that filter/sort by those columns.
// Unique index means the combination must be unique:
// For Feature: (CategoryId, NameEn) → you cannot have two features with the same English name in the same category.
// For CarModel: (BrandId, NameEn, Year) → a brand can’t have two models with the same name in the same year.
// IsUnique(false) just means “create a normal (non-unique) index”.

b.Entity<FeatureCategory>().HasIndex(x => new { x.NameEn, x.NameAr }).IsUnique(false);
b.Entity<Feature>().HasIndex(x => new { x.CategoryId, x.NameEn }).IsUnique();
b.Entity<CarModel>().HasIndex(x => new { x.BrandId, x.NameEn, x.Year }).IsUnique();
b.Entity<CarColor>().HasIndex(x => x.HexCode).IsUnique(false);

// CarImage basic
b.Entity<CarImage>()
    .HasOne(i => i.Variant)
    .WithMany(v => v.Images)
    .HasForeignKey(i => i.VariantId)
    .OnDelete(DeleteBehavior.Cascade);

b.Entity<CarImage>()
    .HasOne(i => i.Color)
    .WithMany()
    .HasForeignKey(i => i.ColorId)
    .OnDelete(DeleteBehavior.SetNull);
    }

































    //EF Core has conventions: it can automatically guess table names, column names, and relationships.
    // But conventions are not always enough. Sometimes you need to:
    // Define relationships (1-to-1, 1-to-many, many-to-many).
    // Configure keys (composite keys).
    // Configure delete behavior (cascade vs restrict).
    // Convert enums to strings instead of numbers.
    // Add indexes and uniqueness constraints.
    // That’s exactly what OnModelCreating(ModelBuilder b) is for:
    // It’s where you tell EF Core how to map your entities to the database schema.

}


//In line 6 we are inheriting from class DbContext a class provided by the EntityFrameworkCore
