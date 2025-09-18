from django.shortcuts import render
from django.http import HttpResponse
from .decorators import rank_required
from amitai123.models import Profile
from django.http import HttpResponse
from django.http import JsonResponse

def home(request):
    return HttpResponse("Hello Django, my app is working!")

@rank_required(1)  # requires rank >= 1
def member_page(request):
    return HttpResponse("Welcome, member or higher!")

@rank_required(2)  # requires rank >= 2
def staff_page(request):
    return HttpResponse("Welcome, staff or higher!")

def create_user(username, password, rank = 1):
    # Check if a user with the given username already exists
    if Profile.objects.filter(user=username).exists():
        return JsonResponse({'status': 'error', 'message': 'Username already in use'}, status=409)
    
    # Create a new profile
    try:
        user = Profile.objects.create(user=username, password=password, rank=rank)
        user.save()
        return JsonResponse({'status': 'success', 'message': 'User created successfully'}, status=201)
    except Exception as e:
        return JsonResponse({'status': 'error', 'message': f'An error occurred: {str(e)}'}, status=500)

def login(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        try:
            Profile.objects.get(user=username, password=password)
            return JsonResponse({'status': 'success', 'message': 'Login successful'}, status=200)
        except Profile.DoesNotExist:
            return JsonResponse({'status': 'error', 'message': 'Invalid credentials'}, status=401)
    else:
        return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=400)

def render_login(request):
    return render(request, 'login.html')  # Ensure 'login.html' exists in the templates directory

def render_register(request):
    return render(request, 'register.html')  # Ensure 'register.html' exists in the templates directory