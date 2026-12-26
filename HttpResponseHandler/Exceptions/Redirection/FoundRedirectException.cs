using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler.Exceptions.Redirection;

public class FoundRedirectException : RedirectionException
{
    public FoundRedirectException(string requestUrl, string redirectUrl)
        : base(302, "Found", requestUrl, redirectUrl,
            "The requested resource was found at another location.")
    {
    }
}