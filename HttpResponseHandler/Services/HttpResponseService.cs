using HttpResponseHandler.Models;
using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Exceptions.Redirection;
using HttpResponseHandler.Exceptions.ClientErrors;
using HttpResponseHandler.Exceptions.ServerErrors;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private static int processedRequests;

    private int successfulResponses;
    private int redirectionResponses;
    private int clientErrors;
    private int serverErrors;

    private readonly List<string> requestHistory = new();

    private ApiResponse? cachedResponse;

    public IReadOnlyList<string> RequestHistory => requestHistory;

    public ApiResponse ProcessRequest(int statusCode, string requestUrl, string httpMethod = "GET")
    {
        try
        {
            ApiResponse response = HandleResponse(statusCode, requestUrl, httpMethod);

            if (statusCode == 204)
            {
                cachedResponse = response;
            }

            if (statusCode == 304 && cachedResponse != null)
            {
                response = cachedResponse with
                {
                    StatusCode = 304,
                    StatusName = "Not Modified",
                    Message = "Cached response reused because the resource has not changed.",
                    Timestamp = DateTime.Now
                };
            }

            if (statusCode < 300)
                successfulResponses++;
            else
                redirectionResponses++;

            requestHistory.Add($"{DateTime.Now} | {statusCode} | {response.StatusName} | {requestUrl}");

            DisplayResponse(response);

            return response;
        }
        catch (RedirectionException ex)
        {
            redirectionResponses++;
            requestHistory.Add($"{DateTime.Now} | {ex.StatusCode} | {ex.StatusName} | {requestUrl}");
            throw;
        }
        catch (ClientErrorException ex)
        {
            clientErrors++;
            requestHistory.Add($"{DateTime.Now} | {ex.StatusCode} | {ex.StatusName} | {requestUrl}");
            throw;
        }
        catch (ServerErrorException ex)
        {
            serverErrors++;
            requestHistory.Add($"{DateTime.Now} | {ex.StatusCode} | {ex.StatusName} | {requestUrl}");
            throw;
        }
        finally
        {
            processedRequests++;

            Console.WriteLine();
            Console.WriteLine("Request execution completed.");
            Console.WriteLine($"Request execution timestamp: {DateTime.Now}");
            Console.WriteLine($"Total processed requests: {processedRequests}");
        }
    }

    public ApiResponse HandleResponse(int statusCode, string requestUrl = "/api/resource", string httpMethod = "GET")
    {
        switch (statusCode)
        {
            case 200:
                return CreateResponse(200, "OK", "Request processed successfully.", new { Result = "Success" });

            case 201:
                return CreateResponse(201, "Created", "Resource created successfully.", new { Result = "Created" });

            case 202:
                return CreateResponse(202, "Accepted", "Request has been accepted for processing.", new { Result = "Accepted" });

            case 204:
                return CreateResponse(204, "No Content", "Request processed successfully. No content returned.", null);

            case 301:
                RedirectRequest(requestUrl, "/api/v2/resource", statusCode, httpMethod);
                break;

            case 302:
                throw new FoundRedirectException(requestUrl, "/api/temporary/resource");

            case 303:
                throw new SeeOtherException(requestUrl, "/api/other/resource");

            case 304:
                if (cachedResponse == null)
                    cachedResponse = CreateResponse(200, "OK", "Cached resource loaded successfully.", new { Result = "Cached Data" });

                return CreateResponse(304, "Not Modified", "Cached response reused because the resource has not changed.", cachedResponse.Data);

            case 307:
                RedirectRequest(requestUrl, "/api/temporary/resource", statusCode, httpMethod);
                break;

            case 308:
                RedirectRequest(requestUrl, "/api/v2/resource", statusCode, httpMethod);
                break;

            case 400:
                ValidateRequest();
                break;

            case 401:
                AuthenticateUser();
                break;

            case 403:
                AuthorizeUser();
                break;

            case 404:
                FindResource();
                break;

            case 405:
                throw new MethodNotAllowedException(requestUrl);

            case 408:
                throw new RequestTimeoutException(requestUrl);

            case 409:
                throw new ConflictException(requestUrl);

            case 422:
                throw new UnprocessableContentException(requestUrl);

            case 429:
                throw new TooManyRequestsException(requestUrl);

            case 500:
                throw new InternalServerErrorException(requestUrl);

            case 501:
                throw new HttpResponseHandler.Exceptions.ServerErrors.NotImplementedException(requestUrl);

            case 502:
                throw new BadGatewayException(requestUrl);

            case 503:
                throw new ServiceUnavailableException(requestUrl);

            case 504:
                throw new GatewayTimeoutException(requestUrl);

            default:
                throw new ArgumentOutOfRangeException(nameof(statusCode), "Unsupported HTTP status code.");
        }

        throw new InvalidOperationException("Unable to process the HTTP response.");
    }

    public void ValidateRequest()
    {
        bool invalidRequest = true;

        if (invalidRequest)
            throw new BadRequestException("/api/register");
    }

    public void AuthenticateUser()
    {
        bool tokenAvailable = false;

        if (!tokenAvailable)
            throw new UnauthorizedException("/api/login");
    }

    public void AuthorizeUser()
    {
        bool isAdmin = false;

        if (!isAdmin)
            throw new ForbiddenException("/api/admin/dashboard");
    }

    public void FindResource()
    {
        bool resourceExists = false;

        if (!resourceExists)
            throw new NotFoundException("/api/resource/invalid");
    }

    public void RedirectRequest(string requestUrl, string redirectUrl, int statusCode, string httpMethod)
    {
        if (statusCode == 301)
            throw new MovedPermanentlyException(requestUrl, redirectUrl);

        if (statusCode == 307)
            throw new TemporaryRedirectException(requestUrl, redirectUrl, httpMethod);

        if (statusCode == 308)
            throw new PermanentRedirectException(requestUrl, redirectUrl, httpMethod);
    }

    public void DisplayResponse(ApiResponse response)
    {
        Console.WriteLine();
        Console.WriteLine("========================================");
        Console.WriteLine("             HTTP RESPONSE");
        Console.WriteLine("========================================");
        Console.WriteLine($"Status Code : {response.StatusCode}");
        Console.WriteLine($"Status Name : {response.StatusName}");
        Console.WriteLine("Category    : " + (response.StatusCode < 300 ? "Success" : "Redirection"));
        Console.WriteLine($"Message     : {response.Message}");
        Console.WriteLine($"Data        : {response.Data ?? "No Data"}");
        Console.WriteLine($"Timestamp   : {response.Timestamp}");
    }

    private ApiResponse CreateResponse(int code, string name, string message, object? data)
    {
        return new ApiResponse(code, name, message, data, DateTime.Now);
    }

    public (int TotalRequests, int SuccessfulResponses, int RedirectionResponses, int ClientSideErrors, int ServerSideErrors) GetResponseStatistics()
    {
        return (
            processedRequests,
            successfulResponses,
            redirectionResponses,
            clientErrors,
            serverErrors
        );
    }

    public void DisplayRequestHistory()
    {
        Console.WriteLine();
        Console.WriteLine("========== REQUEST HISTORY ==========");

        if (requestHistory.Count == 0)
        {
            Console.WriteLine("No request history available.");
            return;
        }

        foreach (string request in requestHistory)
        {
            Console.WriteLine(request);
        }
    }
}