from rest_framework.decorators import api_view
from rest_framework.views import Response
from django.http.response import HttpResponse
@api_view(['GET'])
def get_applications(request):
    return HttpResponse('Hello!')