from rest_framework.decorators import api_view
from rest_framework.views import Response
from . import models

# Retreiving all data from querying the database
@api_view(['GET'])
def get_applications(request):
    data = models.Application.objects.all()
    return Response({'message':'You called me?'})