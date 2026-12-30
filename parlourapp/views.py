from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import BookingForm

def booking(request):
    form = BookingForm()

    if request.method == "POST":
        form = BookingForm(request.POST)

        if form.is_valid():
            form.save()
            messages.success(request, "Your appointment has been booked successfully!")

            return redirect("/#booking")

        else:
            messages.error(request, "Please correct the errors and try again.")

    return render(request, "index.html", {"form": form})