from django.http import HttpResponse

class HealthCheckMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        # For health check paths, temporarily bypass ALLOWED_HOSTS validation
        if request.path in ['/health-check/', '/health/', '/healthz/', '/readiness/']:
            # Temporarily add the request host to META to bypass ALLOWED_HOSTS
            original_host = request.META.get('HTTP_HOST')
            if original_host and original_host not in ['localhost', '127.0.0.1']:
                # Add the host to the request so it passes ALLOWED_HOSTS validation
                request.META['HTTP_HOST'] = 'localhost'

            response = self.get_response(request)

            # Restore original host
            if original_host:
                request.META['HTTP_HOST'] = original_host

            return response

        return self.get_response(request)
