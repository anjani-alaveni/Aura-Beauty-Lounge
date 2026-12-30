
# Create your models here.
from django.db import models


class Booking(models.Model):

    SERVICE_CHOICES = [
        ("Hair Salon", "Hair Salon"),
        ("Skin Treatment", "Skin Treatment"),
        ("Eyebrow & Eyelash", "Eyebrow & Eyelash"),
        ("Head Spa", "Head Spa"),
        ("Manicure", "Manicure"),
        ("Pedicure", "Pedicure"),
        ("Waxing", "Waxing"),
        ("Bridal Makeup", "Bridal Makeup"),
    ]

    customer_name = models.CharField(max_length=100)

    mobile_no = models.CharField(max_length=15)

    email = models.EmailField()

    service = models.CharField(
        max_length=50,
        choices=SERVICE_CHOICES
    )

    date = models.DateField()

    time = models.TimeField()

    def __str__(self):
        return self.customer_name + " - " + self.service