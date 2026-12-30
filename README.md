# ✨ Aura Lounge – Beauty Parlour Appointment Booking System

Aura Lounge is a web-based beauty parlour appointment booking application developed using **Python and Django**. It allows customers to explore beauty services and book appointments online through a simple and user-friendly interface.

The main objective of this project was to understand how a complete web application works, from frontend design to backend development and database integration.

## 🚀 Features

- **Single-Page Website:** Easy navigation through Home, Services, About, Booking, and Contact sections.
- **Services Display:** Showcases eight beauty services:
  - Hair Salon
  - Skin Treatment
  - Eyebrow & Eyelash
  - Head Spa
  - Manicure
  - Pedicure
  - Waxing
  - Bridal Makeup
- **Online Appointment Booking:** Customers can submit their details and select their preferred service, date, and time.
- **Date Validation:** Prevents customers from booking appointments for past dates.
- **Time Validation:** Accepts appointment timings between 11:00 AM and 9:00 PM.
- **Form Validation:** Validates customer details and appointment information on the server side.
- **Success & Error Messages:** Displays booking confirmation and validation messages.
- **Admin Dashboard:** Django Admin allows administrators to view, search, and filter appointment records.
- **Responsive Design:** Provides a user-friendly interface across different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Web framework |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Client-side interactions and validation |
| SQLite / Configured Database | Appointment data storage |
| Django Admin | Appointment management |

## 📂 Project Structure

```text
beauty_parlour/
│
├── manage.py
│
├── beauty_parlour/
│   ├── settings.py
│   ├── urls.py
│   └── ...
│
├── parlourapp/
│   ├── migrations/
│   ├── models.py
│   ├── views.py
│   ├── forms.py
│   ├── admin.py
│   └── ...
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd beauty_parlour
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment

**Windows:**

```bash
venv\Scripts\activate
```

### 5. Install Django

```bash
pip install django
```

### 6. Apply database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 7. Create an admin account

```bash
python manage.py createsuperuser
```

### 8. Run the development server

```bash
python manage.py runserver
```

Open the application in your browser:

http://127.0.0.1:8000/

To access the admin dashboard:

http://127.0.0.1:8000/admin/

## 📅 Appointment Booking Workflow

1. Customers visit the Aura Lounge website.
2. Explore the available beauty services.
3. Select a service and enter their personal details.
4. Choose a preferred appointment date and time.
5. Submit the booking form.
6. Django validates the submitted information.
7. Valid appointments are stored in the database.
8. Customers receive a booking confirmation message.

## 🎯 Challenges & Learning Outcomes

While developing this project, I focused on understanding backend development and how different components of a web application work together.

Key learning outcomes:

- Understanding Django project and application structure.
- Connecting frontend forms with Django views.
- Creating database models and handling form submissions.
- Implementing server-side form validation.
- Working with URL routing and HTTP POST requests.
- Managing database records through Django Admin.
- Debugging errors and understanding their root causes.
- Integrating HTML, CSS, JavaScript, Python, and Django into one application.

## 🔮 Future Enhancements

- Customer login and registration.
- Appointment cancellation and rescheduling.
- Email confirmation for successful bookings.
- Prevention of duplicate time-slot bookings.
- Online payment integration.
- Appointment availability management.

## 👩‍💻 Developer

**Anjani Alaveni**

B.Tech Computer Science and Engineering

GitHub: https://github.com/anjani-alaveni

---

*Aura Lounge – A step towards building practical, real-world web applications.*
