from django.urls import path
from . import views

urlpatterns = [
    path(route='getApplications/', view=views.get_applications, name='getApps'), # Loading the page with the transactions (if there are any)
    path(route='sendApplication/', view=views.send_appData, name='sendApp')
]