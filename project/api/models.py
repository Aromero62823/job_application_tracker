from django.db import models

"""
Application Model that will hold:
    - app_id (Primary Key: AutoField)
    - Company Name (TextField, Required)
    - Title (TextField, Required)
    - Date (DateField, Required)
    - Type (Remote, Onsite, Required)
    - Location (State/City of Job, Not Required)
    - Applied (Boolean, Required)
    - Status: [In Progress, Submitted, Denied, Accepted, No Response]
"""

class Application(models.Model):
    class TypeChoices(models.TextChoices):
        REMOTE = 'Remote', 'REMOTE'
        ONSITE = 'Onsite', 'ONSITE'
        HYBRID = 'Hybrid', 'HYBRID'
        UNKNOWN = 'N/A'

    class StatusChoices(models.TextChoices):
        IN_PROGESS = 'In Progress', 'IN PROGRESS'
        SUBMITTED = 'Submitted', 'SUBMITTED'
        DENIED = 'Denied', 'DENIED'
        ACCEPTED = 'Accepted', 'ACCEPTED'
        NO_RESPONSE = 'No Response', 'NO RESPONSE'


    app_id = models.BigAutoField(primary_key=True)
    company = models.TextField(max_length=100, null=False)
    title = models.TextField(max_length=100, null=False)
    date = models.DateField(null=False)
    type = models.TextField(max_length=6, choices=TypeChoices.choices, default=TypeChoices.UNKNOWN)
    location = models.TextField(max_length=100)
    applied = models.BooleanField(null=False)
    status = models.TextField(max_length=11, default=StatusChoices.IN_PROGESS, choices=StatusChoices.choices)

    
