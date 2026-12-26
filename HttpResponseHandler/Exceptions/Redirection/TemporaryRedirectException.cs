using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler.Exceptions.Redirection;

public class TemporaryRedirectException : RedirectionException
{
    public TemporaryRedirectException(string requestUrl, string redirectUrl, string httpMethod)
        : base(307, "Temporary Redirect", requestUrl, redirectUrl,
            "The resource has been temporarily redirected. HTTP method is preserved.", httpMethod)
    {
    }
}