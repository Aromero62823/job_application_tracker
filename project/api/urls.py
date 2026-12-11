from django.urls import path
from . import views

urlpatterns = [
    path(route='getApplications/', view=views.get_applications, name='applications') # Loading the page with the transactions (if there are any)
]