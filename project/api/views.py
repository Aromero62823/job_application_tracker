from rest_framework.decorators import api_view
from rest_framework.views import Response
from . import models
import json

# Retreiving all data from querying the database
@api_view(['GET'])
def get_applications(request):
    data = models.Application.objects.all()
    return Response({'apps': data.values()})

@api_view(['POST'])
def send_appData(request):
    try:
        body = json.loads(request.body)
        object = models.Application.objects.create(**body)
        object.save()
        return Response({'message': 'Application created!'})
    except:
        return Response({'message': 'Something went wrong'}, )
    
