from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "customer_name",
        "mobile_no",
        "email",
        "service",
        "date",
        "time",
    )

    search_fields = (
        "customer_name",
        "mobile_no",
        "email",
    )

    list_filter = (
        "service",
        "date",
    )

    ordering = ("date", "time")