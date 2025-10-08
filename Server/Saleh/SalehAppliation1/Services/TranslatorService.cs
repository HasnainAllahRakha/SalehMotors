using System.Text;
using System.Text.Json;

namespace SalehApplication1.Services
{
    public class TranslatorService
    {
        private readonly HttpClient _httpClient;

        public TranslatorService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }




        // public: This function can be accessed from other classes or files. It's not private or restricted.
        // async: This function is asynchronous, which means it runs in the background and doesn't block other code while waiting for things like web requests to finish.
        // Task<string>: This means the function returns a task that eventually gives a string. Think of Task<string> like a promise to return a string later.
        // TranslateTextAsync: This is the name of the function. It's common to use Async at the end of names when you're using async/await.
        // string text: The actual text you want to translate.
        // string toLanguage: The language code you want to translate to (like "fr" for French, "ar" for Arabic).
        // string fromLanguage = "en": Optional parameter. If you don’t pass this, it assumes the original text is in English.
        public async Task<string> TranslateTextAsync(string text, string toLanguage, string fromLanguage = "en")
        {
            if (string.IsNullOrWhiteSpace(text))
            {
                Console.WriteLine("⚠️ Text to translate is null or empty. Skipping translation.");
                return "";
            }

            Console.WriteLine($"🔄 Text to translate: '{text}'");


            var route = $"/translate?api-version=3.0&from={fromLanguage}&to={toLanguage}";
            string translatedText = null;
            //This creates the query string(part of the URL) to call the Azure Translator API.
            // var: Automatically figures out the variable type, which here is a string.
            // $"": A string interpolation syntax that lets you insert variables inside the string using { }.
            // fromLanguage and toLanguage: These values will be dynamically placed in the string.

            var requestBody = new object[] { new { Text = text } };
            //             It is a C# object in memory.
            //             That one element is an anonymous C# object with one property: Text.
            //             [
            //     { Text = "Hello, world" }  // In memory, as a C# object — NOT a string or JSON.
            // ]
            // First new → Creates an array
            // This is creating a new array of type object[].
            // You're saying: "Make a new array that can hold anything (object)".
            // This means you're creating a new array that holds just one thing — an anonymous object.
            // new { Text = text } This part is saying: "Create a new anonymous object with one property called Text, whose value is text".
            // "Create a new array (of type object[]) and inside it, put one anonymous object that looks like this: { Text = "some string" }


            var content = new StringContent(JsonSerializer.Serialize(requestBody), Encoding.UTF8, "application/json");
            // You're converting the requestBody object into a JSON string, then creating an HTTP request content out of it.
            // JsonSerializer.Serialize(requestBody): Converts the C# object into a JSON-formatted string.
            // Encoding.UTF8: Ensures that the text uses UTF-8 encoding (standard character encoding on the web).
            // "application/json": Tells the server that you're sending JSON data.
            // ✅ So now you have the HTTP body ready to send to Azure Translator.

            _httpClient.DefaultRequestHeaders.Clear();
            // Clear existing headers (just in case).
            _httpClient.DefaultRequestHeaders.Add("Ocp-Apim-Subscription-Key", _subscriptionKey);
            _httpClient.DefaultRequestHeaders.Add("Ocp-Apim-Subscription-Region", _region);
            // Add two special headers that Azure needs:
            // Subscription Key (Ocp-Apim-Subscription-Key): Your secret key to access Azure Translator.
            // Region (Ocp-Apim-Subscription-Region): The region where your Azure Translator resource is hosted (like "westeurope" or "eastus").

            var response = await _httpClient.PostAsync(_endpoint + route, content);
            //             Make the HTTP Request
            // _httpClient: An instance of HttpClient, a built-in C# class to make web requests.
            // PostAsync(...): Sends an HTTP POST request to the URL and waits for the result.
            // _endpoint: This is your Azure Translator base URL, like "https://api.cognitive.microsofttranslator.com".
            // route: We built this earlier — it adds the /translate?api-version=... part.
            // content: The body we prepared (JSON-formatted text).

            var responseBody = await response.Content.ReadAsStringAsync();

            using var document = JsonDocument.Parse(responseBody);

            try
            {
                using var doc = JsonDocument.Parse(responseBody);
                var root = doc.RootElement;

                if (root.ValueKind == JsonValueKind.Array && root.GetArrayLength() > 0)
                {
                    translatedText = root[0].GetProperty("translations")[0].GetProperty("text").GetString();
                    Console.WriteLine($"✅ Translation result: {translatedText}");
                }
                else
                {
                    Console.WriteLine("❌ ERROR: Response root is not an array. It may be an error object.");
                    Console.WriteLine(root.ToString());
                    Console.WriteLine($"❌ Full Response Body: {responseBody}");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ ERROR in translation parsing: {ex.Message}");
            }

            return translatedText ?? "";
        }
    }
}
