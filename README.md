# VANTAGE MODELS

> A full-stack luxury modeling agency platform — React frontend + Django REST Framework backend with PostgreSQL, Cloudinary image hosting, JWT authentication, and a PDF Comp Card engine.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Authentication](#authentication)
- [Image Management](#image-management)
- [Comp Card PDF Engine](#comp-card-pdf-engine)
- [Django Admin](#django-admin)
- [Deployment](#deployment)
- [Contact](#contact)

---

## Project Overview

Vantage Models is a production-grade agency platform with two main parts:

- **Frontend** — A React + Tailwind CSS landing page with a model discovery grid, live filtering, Quick View sidebar, application modal, and WhatsApp contact integration.
- **Backend** — A Django REST Framework API handling model profiles, image uploads with automatic 3:4 crop and thumbnail generation, PDF comp card generation, JWT-secured model dashboards, booking requests, and a customized Django Admin for agents.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Tailwind CSS, Lucide React |
| Backend | Django 4.2, Django REST Framework 3.15 |
| Database | PostgreSQL 15 |
| Auth | JWT via `djangorestframework-simplejwt` |
| Image Hosting | Cloudinary (AWS S3 alternative included) |
| Image Processing | `django-imagekit` — auto 3:4 crop + thumbnails |
| Filtering | `django-filter` |
| PDF Engine | ReportLab |
| CORS | `django-cors-headers` |
| Email | Gmail SMTP |
| Production | Gunicorn + WhiteNoise |

---

## Project Structure

```
vantage/
├── frontend/
│   └── VantageModels.jsx          # Complete React landing page
│
├── vantage_backend/
│   ├── vantage/
│   │   ├── settings.py            # Full Django configuration
│   │   └── urls.py                # Root URL routing
│   │
│   ├── models_api/
│   │   ├── models.py              # DB schema: ModelProfile, MediaGallery, Application, BookingRequest
│   │   ├── serializers.py         # DRF serializers (list, detail, comp card, write)
│   │   ├── views.py               # All API views + PDF comp card engine
│   │   ├── filters.py             # Heavy filtering (height, gender, hair, eyes)
│   │   └── admin.py               # Custom admin with thumbnails
│   │
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
```

---

## Backend Setup

### Prerequisites

- Python 3.11+
- PostgreSQL 15+
- A [Cloudinary](https://cloudinary.com) account (free tier works)

### 1. Clone and create virtual environment

```bash
git clone https://github.com/yourrepo/vantage-models.git
cd vantage-models/vantage_backend

python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment

```bash
cp .env.example .env
# Open .env and fill in all values (see Environment Variables section below)
```

### 4. Create the PostgreSQL database

```bash
psql -U postgres
CREATE DATABASE vantage_db;
\q
```

### 5. Run migrations

```bash
python manage.py migrate
```

### 6. Create a superuser (agency admin)

```bash
python manage.py createsuperuser
```

### 7. Start the development server

```bash
python manage.py runserver
# API available at: http://localhost:8000/api/v1/
# Admin panel at:   http://localhost:8000/admin/
```

---

## Frontend Setup

The frontend is a single self-contained React file. To run it:

```bash
# Create a new React app (or use an existing one)
npx create-react-app vantage-frontend
cd vantage-frontend

# Replace src/App.js content with VantageModels.jsx
# or add it as a component

npm install lucide-react
npm start
# Frontend at: http://localhost:3000
```

> **Google Fonts** (Playfair Display + Montserrat) are loaded via `@import` inside the component — no extra configuration needed.

---

## Environment Variables

Copy `.env.example` to `.env` and fill in:

```env
# Django
SECRET_KEY=your-secret-key-minimum-50-characters
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# PostgreSQL
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/vantage_db

# CORS — your React frontend origin
CORS_ALLOWED_ORIGINS=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=dwijrajvaghela958@gmail.com
EMAIL_HOST_PASSWORD=your-gmail-app-password
```

> **Gmail tip:** You need a [Gmail App Password](https://myaccount.google.com/apppasswords), not your regular password. Enable 2FA on your Google account first, then generate an App Password.

---

## Database Schema

### `ModelProfile`

| Field | Type | Notes |
|---|---|---|
| `full_name` | CharField | Display name |
| `slug` | SlugField | Auto-generated from name, used in URLs |
| `gender` | CharField | women / men / non_binary |
| `category` | CharField | editorial / classic / new_face / curve / commercial / runway |
| `bio` | TextField | Short editorial bio |
| `height_cm` | FloatField | Stored in CM; `.height_imperial` property converts to feet/inches |
| `bust_chest` | CharField | e.g. "32B" or "38" |
| `waist_cm` | FloatField | CM; `.waist_inches` converts |
| `hips_cm` | FloatField | CM; `.hips_inches` converts |
| `shoe_size` | CharField | EU sizing |
| `eye_color` | CharField | Enum choice |
| `hair_color` | CharField | Enum choice |
| `status` | CharField | active / inactive / pending / suspended |
| `is_featured` | BooleanField | Pins model to top of grid |
| `hero_image` | ProcessedImageField | Auto-resized to 800×1067px (3:4) on upload |
| `instagram` / `tiktok` / `website` | CharField / URLField | Social handles |

**Unit conversion helpers built into the model:**
```python
model.height_imperial      # "5'11\""
model.waist_inches         # "24\""
model.measurements_display # Full dict in both CM and imperial
```

### `MediaGallery`

| Field | Type | Notes |
|---|---|---|
| `model_profile` | ForeignKey | → ModelProfile |
| `category` | CharField | portfolio / polaroids / campaign / runway / video |
| `image` | ProcessedImageField | **Auto-cropped to 3:4** on every upload via imagekit |
| `thumb_grid` | ImageSpecField | 420×560px — for the discovery grid |
| `thumb_admin` | ImageSpecField | 80×107px — for the Django Admin list view |
| `thumb_polaroid` | ImageSpecField | 200×267px — for the Quick View sidebar |
| `display_order` | IntegerField | Controls sort order within a category |
| `is_cover` | BooleanField | Only one cover allowed per model (enforced in `save()`) |

### `Application`

| Field | Type | Notes |
|---|---|---|
| `full_name`, `email`, `phone` | Standard fields | Applicant contact |
| `date_of_birth` | DateField | Validated: must be 16–50 years old |
| `height_cm` | FloatField | Validated: minimum 150cm |
| `digital_headshot` | ImageField | Required |
| `digital_full_body` | ImageField | Required |
| `digital_profile` | ImageField | Required |
| `digital_natural` | ImageField | Required |
| `status` | CharField | pending / reviewing / accepted / declined / waitlist |

### `BookingRequest`

| Field | Type | Notes |
|---|---|---|
| `client_name`, `client_email` | Standard fields | Client contact |
| `brand` | CharField | Brand/company name |
| `booking_type` | CharField | editorial / campaign / runway / ecommerce / lookbook / event |
| `models_requested` | ManyToManyField | → ModelProfile (multiple models per booking) |
| `shoot_date` | DateField | Validated: cannot be in the past |
| `budget_range` | CharField | e.g. "$5,000–$10,000" |
| `status` | CharField | enquiry / confirmed / completed / cancelled / on_hold |

---

## API Reference

**Base URL:** `http://localhost:8000/api/v1/`

### Public Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/models/` | Discovery grid with filtering |
| `GET` | `/models/<slug>/` | Full model profile |
| `GET` | `/models/<slug>/gallery/` | Model's media gallery |
| `GET` | `/models/<slug>/comp-card/` | Download PDF Comp Card |
| `POST` | `/apply/` | Submit model application (multipart/form-data) |
| `POST` | `/bookings/` | Submit booking enquiry |
| `GET` | `/stats/` | Agency headline numbers |
| `GET` | `/utils/height/?cm=180` | Unit conversion utility |

### Filtering the Discovery Grid

`GET /api/v1/models/` accepts the following query parameters:

```
gender=women                    # women | men | non_binary
category=editorial              # editorial | runway | commercial | ...
hair_color=blonde               # blonde | brunette | black | auburn | ...
hair_color=platinum             # stack multiple values for OR logic
eye_color=blue
height_min=170                  # CM
height_max=185                  # CM
height_min_ft=5.75              # decimal feet (5'9" = 5.75)
waist_max=65
is_featured=true
search=solene                   # searches name, bio, nationality
ordering=-is_featured           # prefix - for descending
page=2                          # pagination (20 per page)
```

**Example — find a featured blonde editorial model between 5'9" and 6'0":**
```
GET /api/v1/models/?gender=women&category=editorial&hair_color=blonde&height_min_ft=5.75&height_max_ft=6.0&is_featured=true
```

### Protected Endpoints (JWT required)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/dashboard/profile/` | View own profile |
| `PATCH` | `/dashboard/profile/` | Update bio, social, contact only |
| `GET` | `/dashboard/polaroids/` | List own polaroids |
| `POST` | `/dashboard/polaroids/` | Upload new polaroid |
| `DELETE` | `/dashboard/polaroids/<id>/` | Delete own polaroid |

---

## Authentication

The API uses **JWT (JSON Web Tokens)**. Models log in to manage their own polaroids and contact info. Agents use the Django Admin.

### Obtain tokens

```bash
POST /api/v1/auth/token/
Content-Type: application/json

{
  "username": "solene.marceau",
  "password": "yourpassword"
}
```

Response:
```json
{
  "access": "eyJ0eXAiOiJKV1Q...",
  "refresh": "eyJ0eXAiOiJKV1Q..."
}
```

### Use the access token

```bash
GET /api/v1/dashboard/profile/
Authorization: Bearer eyJ0eXAiOiJKV1Q...
```

### Refresh the access token

```bash
POST /api/v1/auth/token/refresh/
Content-Type: application/json

{ "refresh": "eyJ0eXAiOiJKV1Q..." }
```

### Logout (blacklist token)

```bash
POST /api/v1/auth/token/logout/
Authorization: Bearer eyJ0eXAiOiJKV1Q...

{ "refresh": "eyJ0eXAiOiJKV1Q..." }
```

---

## Image Management

All images go through two layers of processing automatically:

**1. Upload processing (django-imagekit `ProcessedImageField`)**
Every image uploaded to `ModelProfile.hero_image` or `MediaGallery.image` is automatically:
- Resized to **800×1067px** (enforcing the 3:4 portrait ratio critical for grid consistency)
- Saved as JPEG at 85–88% quality
- Uploaded to Cloudinary and served via their global CDN

**2. Thumbnail generation (`ImageSpecField`)**
Three thumbnail sizes are generated on demand and cached:

| Spec | Size | Used for |
|---|---|---|
| `thumb_grid` | 420×560px | Discovery grid cards |
| `thumb_sm` | 300×400px | Quick View sidebar hero |
| `thumb_xs` | 150×200px | Django Admin list view |
| `thumb_polaroid` | 200×267px | Polaroid strip in Quick View |
| `thumb_admin` | 80×107px | MediaGallery admin inline |

**Switching from Cloudinary to AWS S3:**
In `settings.py`, comment out the Cloudinary block and uncomment the S3 block. Install `boto3` and `django-storages` (both already in `requirements.txt`).

---

## Comp Card PDF Engine

`GET /api/v1/models/<slug>/comp-card/` returns a downloadable A4 PDF.

Built with **ReportLab**, the layout is:

```
┌─────────────────────────────────────────┐
│  VANTAGE           NEW YORK · PARIS...  │  ← Black header bar
├──────────────────┬──────────────────────┤
│                  │  SOLÈNE MARCEAU      │
│                  │  Editorial · Women   │
│   Hero Image     │  ─────────────────  │
│   (3:4 ratio)    │  HEIGHT  5'11"       │
│                  │  BUST    32B         │
│                  │  WAIST   24"         │
│                  │  HIPS    35"         │
│                  │  SHOES   9           │
│                  │  EYES    Green       │
│                  │  HAIR    Brunette    │
├──────────────────┴──────────────────────┤
│  [Photo 1]  [Photo 2]  [Photo 3]  [Photo 4]  │  ← Top 4 portfolio shots
├─────────────────────────────────────────┤
│  @instagram      bookings@agency.com    │  ← Black footer bar
└─────────────────────────────────────────┘
```

All measurements are shown in imperial units (feet/inches) for the standard print comp card. CM values appear in parentheses below.

---

## Django Admin

Access at `http://localhost:8000/admin/` after creating a superuser.

**Model Profiles list view** — shows a 50×67px thumbnail of every model, their height in imperial, hair/eye color, status, and a featured toggle — all editable inline without opening each record.

**Applications list view** — shows all 4 digital photos side-by-side for fast visual review. Agents can change status (pending → reviewing → accepted/declined) directly in the list.

**Media Gallery inline** — gallery images appear as 60×80px thumbnails directly on the model's edit page, with drag-and-drop display order.

**Booking Requests** — filter-horizontal widget for selecting multiple models per booking, with a model count column in the list view.

The admin header reads **"VANTAGE MODELS"** instead of the default Django branding.

---

## Deployment

### Production checklist

```python
# settings.py — change these for production:
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']
CORS_ALLOWED_ORIGINS = ['https://yourfrontend.com']
```

### Run with Gunicorn

```bash
pip install gunicorn
gunicorn vantage.wsgi:application --bind 0.0.0.0:8000 --workers 3
```

### Collect static files

```bash
python manage.py collectstatic --noinput
```

### Recommended hosting

| Service | Use |
|---|---|
| [Railway](https://railway.app) | Easy Django + PostgreSQL deploy |
| [Render](https://render.com) | Free tier available |
| [Heroku](https://heroku.com) | Classic PaaS option |
| [DigitalOcean App Platform](https://digitalocean.com) | Production-grade |
| [Vercel](https://vercel.com) | React frontend only |

---

## Contact

**Agency contact:**
- Email: [dwijrajvaghela958@gmail.com](mailto:dwijrajvaghela958@gmail.com)
- WhatsApp: [Chat directly](https://wa.me/918849109952)

**Vantage Models**
New York · Paris · Milan · Tokyo
Est. 2006
