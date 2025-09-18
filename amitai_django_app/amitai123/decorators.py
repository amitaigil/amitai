from django.http import HttpResponseForbidden
from functools import wraps

def rank_required(min_rank):
    """
    Decorator factory: requires user to have at least `min_rank`.
    Usage: @rank_required(2)
    """
    def decorator(view_func):
        @wraps(view_func)
        def _wrapped_view(request, *args, **kwargs):
            if not request.user.is_authenticated:
                return HttpResponseForbidden("You must be logged in.")
            
            # assuming user has `rank` attribute
            if getattr(request.user, "rank", 0) < min_rank:
                return HttpResponseForbidden("Your rank is too low.")
            
            return view_func(request, *args, **kwargs)
        return _wrapped_view
    return decorator