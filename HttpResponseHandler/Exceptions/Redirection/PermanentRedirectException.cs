using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler.Exceptions.Redirection;

public class PermanentRedirectException : RedirectionException
{
    public PermanentRedirectException(string requestUrl, string redirectUrl, string httpMethod)
        : base(308, "Permanent Redirect", requestUrl, redirectUrl,
            "The resource has been permanently redirected. HTTP method is preserved.", httpMethod)
    {
    }
}