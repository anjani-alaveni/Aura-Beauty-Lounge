from django import forms
from .models import Booking
from django.utils import timezone
import datetime

class BookingForm(forms.ModelForm):

    class Meta:
        model = Booking

        fields = [
            "customer_name",
            "mobile_no",
            "email",
            "service",
            "date",
            "time",
        ]

        labels = {
            "customer_name": "Customer Name",
            "mobile_no": "Mobile Number",
            "email": "Email Address",
            "service": "Select Beauty Service",
            "date": "Booking Date",
            "time": "Booking Time",
        }

        widgets = {
            "customer_name": forms.TextInput(attrs={
                "placeholder": "Enter your name"
            }),

            "mobile_no": forms.TextInput(attrs={
                "type": "tel",
                "placeholder": "Enter your mobile number",
                "pattern": "[0-9]{10}",
                "maxlength": "10"
            }),

            "email": forms.EmailInput(attrs={
                "placeholder": "Enter your email"
            }),

            "date": forms.DateInput(attrs={
                "type": "date"
            }),

            "time": forms.TimeInput(attrs={
               "type": "time",
               "min": "11:00",
               "max": "21:00",
             }),
            
        }

    def clean_mobile_no(self):
        mobile = self.cleaned_data["mobile_no"]

        if len(mobile) != 10 or not mobile.isdigit():
            raise forms.ValidationError(
                "Enter a valid 10-digit mobile number."
            )

        return mobile

    def clean_date(self):
      selected_date = self.cleaned_data["date"]

      if selected_date < timezone.localdate():
        raise forms.ValidationError(
            "You cannot book a past date. Please select today or a future date."
        )
      return selected_date


    def clean_time(self):
      selected_time = self.cleaned_data["time"]

      opening_time = datetime.time(11, 0)
      closing_time = datetime.time(21, 0)

      if not opening_time <= selected_time <= closing_time:
          raise forms.ValidationError(
            "Bookings are available only between 11:00 AM and 9:00 PM."
        )

      return selected_time
    