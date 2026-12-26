using HttpResponseHandler.Services;
using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Exceptions.Redirection;
using HttpResponseHandler.Exceptions.ClientErrors;
using HttpResponseHandler.Exceptions.ServerErrors;

namespace HttpResponseHandler;

class Program
{
    static void Main(string[] args)
    {
        HttpResponseService service = new HttpResponseService();

        bool running = true;

        while (running)
        {
            Console.WriteLine();
            Console.WriteLine("========================================");
            Console.WriteLine("       HTTP RESPONSE HANDLING SYSTEM");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Simulate Successful Response");
            Console.WriteLine("2. Simulate Redirection Response");
            Console.WriteLine("3. Simulate Client-Side Error");
            Console.WriteLine("4. Simulate Server-Side Error");
            Console.WriteLine("5. Enter Custom HTTP Status Code");
            Console.WriteLine("6. Display Request History");
            Console.WriteLine("7. Display Response Statistics");
            Console.WriteLine("8. Exit");
            Console.WriteLine("========================================");
            Console.Write("Enter your choice: ");

            string? choice = Console.ReadLine();

            switch (choice)
            {
                case "1":
                    ProcessCategory(service, new[] { 200, 201, 202, 204 });
                    break;

                case "2":
                    ProcessCategory(service, new[] { 301, 302, 303, 304, 307, 308 });
                    break;

                case "3":
                    ProcessCategory(service, new[] { 400, 401, 403, 404, 405, 408, 409, 422, 429 });
                    break;

                case "4":
                    ProcessCategory(service, new[] { 500, 501, 502, 503, 504 });
                    break;

                case "5":
                    Console.Write("Enter HTTP status code: ");

                    if (int.TryParse(Console.ReadLine(), out int customCode))
                    {
                        ProcessRequest(service, customCode);
                    }
                    else
                    {
                        Console.WriteLine("Please enter a valid numeric status code.");
                    }

                    break;

                case "6":
                    service.DisplayRequestHistory();
                    break;

                case "7":
                    DisplayStatistics(service);
                    break;

                case "8":
                    running = false;
                    Console.WriteLine("Thank you for using HTTP Response Handling System.");
                    break;

                default:
                    Console.WriteLine("Invalid menu choice. Please try again.");
                    break;
            }
        }
    }

    static void ProcessCategory(HttpResponseService service, int[] statusCodes)
    {
        Console.WriteLine();
        Console.WriteLine("Available HTTP Status Codes:");

        foreach (int code in statusCodes)
        {
            Console.WriteLine(code);
        }

        Console.Write("Enter status code: ");

        if (int.TryParse(Console.ReadLine(), out int statusCode))
        {
            if (statusCodes.Contains(statusCode))
            {
                ProcessRequest(service, statusCode);
            }
            else
            {
                Console.WriteLine("Please select a status code from the displayed category.");
            }
        }
        else
        {
            Console.WriteLine("Invalid status code.");
        }
    }

    static void ProcessRequest(HttpResponseService service, int statusCode)
    {
        string requestUrl = GetRequestUrl(statusCode);

        Console.Write("Enter HTTP method (GET/POST/PUT/DELETE): ");
        string httpMethod = Console.ReadLine()?.ToUpper() ?? "GET";

        try
        {
            service.ProcessRequest(statusCode, requestUrl, httpMethod);
        }
        catch (UnauthorizedException ex) when (ex.StatusCode == 401)
        {
            DisplayException("AUTHENTICATION ERROR", ex);
        }
        catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
        {
            DisplayException("RATE LIMIT ERROR", ex);
        }
        catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
        {
            DisplayException("TEMPORARY SERVER FAILURE", ex);
        }
        catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
        {
            DisplayException("GATEWAY TIMEOUT ERROR", ex);
        }
        catch (RedirectionException ex)
        {
            Console.WriteLine();
            Console.WriteLine("========================================");
            Console.WriteLine("          REDIRECTION RESPONSE");
            Console.WriteLine("========================================");
            Console.WriteLine($"Request URL  : {ex.RequestUrl}");
            Console.WriteLine($"Status Code  : {ex.StatusCode}");
            Console.WriteLine($"Status Name  : {ex.StatusName}");
            Console.WriteLine($"Redirect URL : {ex.RedirectUrl}");
            Console.WriteLine($"HTTP Method  : {ex.HttpMethod}");
            Console.WriteLine($"Message      : {ex.Message}");
        }
        catch (ClientErrorException ex)
        {
            DisplayException("CLIENT-SIDE ERROR", ex);
        }
        catch (ServerErrorException ex)
        {
            DisplayException("SERVER-SIDE ERROR", ex);
        }
        catch (HttpResponseException ex)
        {
            DisplayException("HTTP RESPONSE ERROR", ex);
        }
        catch (ArgumentOutOfRangeException ex)
        {
            Console.WriteLine($"Invalid Status Code: {ex.Message}");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Unexpected Error: {ex.Message}");
        }
    }

    static void DisplayException(string heading, HttpResponseException ex)
    {
        Console.WriteLine();
        Console.WriteLine("========================================");
        Console.WriteLine($"          {heading}");
        Console.WriteLine("========================================");
        Console.WriteLine($"Request URL : {ex.RequestUrl}");
        Console.WriteLine($"Status Code : {ex.StatusCode}");
        Console.WriteLine($"Status Name : {ex.StatusName}");
        Console.WriteLine($"Exception   : {ex.GetType().Name}");
        Console.WriteLine($"Message     : {ex.Message}");
        Console.WriteLine($"Timestamp   : {ex.Timestamp}");
    }

    static string GetRequestUrl(int statusCode)
    {
        return statusCode switch
        {
            301 => "/api/v1/profile",
            302 => "/api/products",
            303 => "/api/submit",
            304 => "/api/cached/resource",
            307 => "/api/temporary/resource",
            308 => "/api/v1/orders",
            401 => "/api/login",
            403 => "/api/admin/dashboard",
            404 => "/api/resource/invalid",
            409 => "/api/register",
            422 => "/api/register",
            429 => "/api/request",
            500 => "/api/database",
            501 => "/api/feature",
            502 => "/api/upstream",
            503 => "/api/reports",
            504 => "/api/gateway",
            _ => "/api/resource"
        };
    }

    static void DisplayStatistics(HttpResponseService service)
    {
        var statistics = service.GetResponseStatistics();

        Console.WriteLine();
        Console.WriteLine("========================================");
        Console.WriteLine("          RESPONSE STATISTICS");
        Console.WriteLine("========================================");
        Console.WriteLine($"Total Requests        : {statistics.TotalRequests}");
        Console.WriteLine($"Successful Responses  : {statistics.SuccessfulResponses}");
        Console.WriteLine($"Redirection Responses : {statistics.RedirectionResponses}");
        Console.WriteLine($"Client-Side Errors    : {statistics.ClientSideErrors}");
        Console.WriteLine($"Server-Side Errors    : {statistics.ServerSideErrors}");
    }
}