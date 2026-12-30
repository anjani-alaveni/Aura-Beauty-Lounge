
// ===================================
// AURA BEAUTY LOUNGE - JAVASCRIPT
// ===================================


// 1. SMOOTH SCROLLING

const navigationLinks = document.querySelectorAll(
    '.nav-links a, .hero-content .btn, .service-card a'
);

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }

    });

});


// 2. NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// 3. SERVICE BOOKING

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(function(card) {

    const bookButton = card.querySelector("a");

    if (bookButton) {

        bookButton.addEventListener("click", function() {

            const serviceName = card.querySelector("h3").textContent.trim();

            const bookingSection = document.querySelector("#booking");

            const serviceField = document.querySelector(
                'select[name="service"]'
            );

            if (serviceField) {

                const options = serviceField.options;

                for (let i = 0; i < options.length; i++) {

                    if (
                        options[i].text.trim() === serviceName ||
                        options[i].value.trim() === serviceName
                    ) {
                        serviceField.selectedIndex = i;
                        break;
                    }

                }

            }

        });

    }

});


// 4. BOOKING FORM VALIDATION

const bookingForm = document.querySelector(".book_appointment");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        const phoneField = bookingForm.querySelector(
            'input[type="tel"]'
        );

        if (phoneField) {

            const phone = phoneField.value.trim();

            if (!/^[0-9]{10}$/.test(phone)) {

                event.preventDefault();

                alert("Please enter a valid 10-digit mobile number.");

                phoneField.focus();

                return;

            }

        }

        const dateField = bookingForm.querySelector(
            'input[type="date"]'
        );

        if (dateField && dateField.value) {

            const selectedDate = new Date(
                dateField.value + "T00:00:00"
            );

            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {

                event.preventDefault();

                alert("Please select a valid appointment date.");

                dateField.focus();

                return;

            }

        }

    });

}



// Date and time restrictions
const dateInput = document.querySelector('input[name="date"]');
const timeInput = document.querySelector('input[name="time"]');

// Disable past dates
if (dateInput) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const todayDate = `${year}-${month}-${day}`;

    dateInput.setAttribute("min", todayDate);
}

// Allow booking only between 11 AM and 9 PM
if (timeInput) {
    timeInput.setAttribute("min", "11:00");
    timeInput.setAttribute("max", "21:00");

    timeInput.addEventListener("change", function () {
        if (this.value) {
            if (this.value < "11:00" || this.value > "21:00") {
                alert("Please select a time between 11:00 AM and 9:00 PM.");
                this.value = "";
            }
        }
    });
}


// 6. BACK TO TOP BUTTON

const topButton = document.querySelector("#topButton");

if (topButton) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 7. SUCCESS MESSAGE AUTO HIDE

const successMessage = document.querySelector(".success-message");

if (successMessage) {

    setTimeout(function() {

        successMessage.style.opacity = "0";

        setTimeout(function() {
            successMessage.style.display = "none";
        }, 500);

    }, 4000);

}
