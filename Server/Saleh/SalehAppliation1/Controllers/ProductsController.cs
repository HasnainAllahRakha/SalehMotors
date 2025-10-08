using Microsoft.AspNetCore.Mvc;
using SalehApplication1.Data;
using SalehApplication1.Models;
using Microsoft.EntityFrameworkCore;

namespace SalehApplication1.Controllers;



//"Hey .NET, this class is a controller for an API — please handle it accordingly."
[ApiController]
//It tells ASP.NET Core how to match HTTP requests to this controller based on the URL.Route is the attribute name.
//The string "api/[controller]" is the route template.[controller] is a token that ASP.NET will automatically replace with the controller’s class name without the Controller suffix.
// If your controller is named: Then: [Route("api/[controller]")]  Will become:api/products
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{

    //DI was created but was not passed manually so who did it?When your app runs and receives an HTTP request.GET /api/products
    //     ASP.NET Core:
    // Figures out that the request needs to go to ProductsController.
    // Creates an instance of ProductsController.
    // Sees that the constructor needs AppDbContext.
    // Looks in the built-in DI container (which you configured in Program.cs with .AddDbContext<AppDbContext>()).
    // Gets an instance of AppDbContext from the DI container.
    // Passes it into the constructor when creating the controller.
    //Where Is the Dependency Registered?
    //In Program.cs:
    // builder.Services.AddDbContext<AppDbContext>(options =>
    // options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));


    private readonly AppDbContext _context;

    public ProductsController(AppDbContext context)
    {
        _context = context;
    }


    // Tells ASP.NET that this method responds to HTTP GET requests.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
    //This is an asynchronous method.
    {
        return await _context.Products.ToListAsync();//Asynchronously retrieves all the records from the Products table.
        //Converts them to a List<Product>.If you used ToList() (sync), the main thread would block.
        //It fetches all the rows from the Products table from the database using EF Core asynchronously.
    }

    [HttpPost]
    public async Task<ActionResult<Product>> AddProduct(Product product)//Task is basically the return type means 
    //it will return us the promise now Actionresult is respsone like 200/404 if we want other data also  we use Product
    {
        _context.Products.Add(product);//// prepares the insert
        await _context.SaveChangesAsync();//Sends all the pending changes in the DbContext to the database.In this case: it inserts the new product into the Products table.
        return CreatedAtAction(nameof(GetProducts), new { id = product.Id }, product);//"We successfully created a new product, and here is the product data. Also, here's the URL where the client can fetch this newly created product.
                                                                                      //This is a special helper method from ASP.NET Core used when a POST request successfully creates a new resource.
                                                                                      //It returns:
                                                                                      // HTTP Status 201 Created

        // A Location header pointing to the new resource

        // The resource itself (in the response body)
        // CreatedAtAction(
        //     nameof(GetProducts),          // 1️⃣ action method name (string)
        //     new { id = product.Id },      // 2️⃣ route values (to build URL)
        //     product                       // 3️⃣ response body
        // )
        // nameof(...) is a C# operator that returns the name of a method/property as a string.

        // So, nameof(GetProducts) → "GetProducts"
        // new { id = product.Id }
        // This creates an anonymous object to pass route parameters.

        // Suppose product.Id = 5

        // Then this becomes: { id = 5 }

        // ASP.NET uses it to build the URL: /api/products/5
        //  This only works correctly if your [HttpGet("{id}")] route exists.

        // So now the response includes:

        // http
        // Copy
        // Edit
        // Location: /api/products/5
    }
}
