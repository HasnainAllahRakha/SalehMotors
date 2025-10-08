using CloudinaryDotNet;//The main namespace for Cloudinary’s .NET SDK
using CloudinaryDotNet.Actions;//Includes classes like ImageUploadResult, ImageUploadParams, DeletionResult, etc.
using Microsoft.Extensions.Options;//Helps with reading configuration (like appsettings.json) using strongly typed classes (CloudinarySettings).

namespace SalehApplication1.Services
{
    // This class maps the configuration values (from appsettings.json) so you can inject them into the service.
    public class CloudinarySettings
    {
        public string CloudName { get; set; } = "";
        public string ApiKey { get; set; } = "";
        public string ApiSecret { get; set; } = "";
    }

    public class CloudinaryService//This class handles image uploading and deletion logic.
    {
        private readonly Cloudinary _cloudinary;//_cloudinary is a private field that will hold the configured Cloudinary client object.

        public CloudinaryService(IOptions<CloudinarySettings> config)//IOptions<T> is a .NET Core built-in interface used to inject configuration settings.
        {
            //Account is a class from the Cloudinary SDK that holds your Cloudinary credentials:
            var account = new Account(
                config.Value.CloudName,
                config.Value.ApiKey,
                config.Value.ApiSecret
            );

            _cloudinary = new Cloudinary(account);//Create a new Cloudinary client and give it the account object so it knows what credentials to use.
                                                  //Because the Cloudinary class needs your credentials (cloud name, API key, secret) to connect to your Cloudinary account.
                                                  //_cloudinary	You store the Cloudinary client in this field, so you can use it in other methods like .Upload()
                                                  //Cloudinary is the SDK class that gives you methods like UploadAsync, DestroyAsync, etc.
        }

        public async Task<ImageUploadResult> UploadImageAsync(IFormFile file)//This is the uploaded file
                                                                             //IFormFile is from ASP.NET Core and represents a file uploaded by a client (like from a form).

        {
            var uploadResult = new ImageUploadResult();//will store Cloudinary’s response like the URL, public ID, etc.
                                                       //ImageUploadResult is a model class from Cloudinary SDK.
                                                       //You use new because you're creating an empty instance to fill later.

            if (file.Length > 0)//Ensures the file is not empty.
            {
                using var stream = file.OpenReadStream();//opens a readable stream from the uploaded file.//This opens a stream (like a water pipe) to read the file's binary content.
                                                         //It’s needed because Cloudinary needs the raw stream to upload the image.

                // ImageUploadParams is a class from Cloudinary SDK.
                //             You configure how the image should be uploaded:
                // Which file to upload
                // What transformation to apply (resize, crop, etc.)
                var uploadParams = new ImageUploadParams
                {
                    File = new FileDescription(file.FileName, stream),// contains both file name and stream.
                    Folder = "your-folder-name" // optional: organize files in Cloudinary
                };

                uploadResult = await _cloudinary.UploadAsync(uploadParams);//UploadAsync is an async method that uploads the image to Cloudinary.
            }

            return uploadResult;
        }

        // publicId: This is the image’s unique ID in Cloudinary (you get it from upload result).

        // DeletionParams: Wraps the ID to delete.

        // DestroyAsync(): Sends a delete request to Cloudinary.

        // The result (success/failure info) is returned.
        public async Task<DeletionResult> DeleteImageAsync(string publicId)
        {
            var deleteParams = new DeletionParams(publicId);
            var result = await _cloudinary.DestroyAsync(deleteParams);
            return result;
        }
    }
}
