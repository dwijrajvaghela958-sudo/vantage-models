from django.db import models
from imagekit.models import ImageSpecField
from imagekit.processors import ResizeToFill

def cm_to_inches(cm):
    """Helper function to convert CM to Inches"""
    return round(cm * 0.393701, 1)

class Profile(models.Model):
    AGENCY_CATEGORY_CHOICES = [
        ('EDITORIAL', 'Editorial'),
        ('CLASSIC', 'Classic'),
        ('NEW_FACE', 'New Face'),
        ('COMMERCIAL', 'Commercial'),
        ('CURVE', 'Curve'),
        ('RUNWAY', 'Runway')
    ]
    
    GENDER_CHOICES = [
        ('MALE', 'Male'),
        ('FEMALE', 'Female'),
        ('NON_BINARY', 'Non-Binary')
    ]

    STATUS_CHOICES = [
        ('ACTIVE', 'Active'),
        ('INACTIVE', 'Inactive')
    ]

    # Identity
    full_name = models.CharField(max_length=255)
    agency_category = models.CharField(max_length=20, choices=AGENCY_CATEGORY_CHOICES, default='NEW_FACE')
    gender = models.CharField(max_length=15, choices=GENDER_CHOICES, default='FEMALE')
    bio = models.TextField(blank=True, null=True)

    # Physical Stats
    height_cm = models.IntegerField(help_text="Height in cm")
    bust_chest_cm = models.IntegerField(help_text="Bust/Chest in cm")
    waist_cm = models.IntegerField(help_text="Waist in cm")
    hips_cm = models.IntegerField(help_text="Hips in cm")
    shoe_size_eu = models.FloatField(help_text="EU Shoe Size")
    eye_color = models.CharField(max_length=50)
    hair_color = models.CharField(max_length=50)

    # Metadata
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ACTIVE')
    social_handle = models.CharField(max_length=255, blank=True, null=True, help_text="e.g. @model_name")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.full_name

    @property
    def height_in(self):
        return cm_to_inches(self.height_cm)
    
    @property
    def bust_chest_in(self):
        return cm_to_inches(self.bust_chest_cm)

    @property
    def waist_in(self):
        return cm_to_inches(self.waist_cm)
        
    @property
    def hips_in(self):
        return cm_to_inches(self.hips_cm)


class MediaGallery(models.Model):
    CATEGORY_CHOICES = [
        ('PORTFOLIO', 'Portfolio'),
        ('POLAROID', 'Polaroids'),
        ('VIDEO', 'Video')
    ]

    profile = models.ForeignKey(Profile, related_name='gallery', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='models/gallery/')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='PORTFOLIO')
    display_order = models.IntegerField(default=0)
    
    # 3:4 Aspect ratio for grid thumbnails
    thumbnail = ImageSpecField(source='image',
                               processors=[ResizeToFill(300, 400)],
                               format='JPEG',
                               options={'quality': 85})

    # High-res 3:4 crop for Comp Cards and modals
    standard_crop = ImageSpecField(source='image',
                               processors=[ResizeToFill(900, 1200)],
                               format='JPEG',
                               options={'quality': 95})
    
    class Meta:
        ordering = ['display_order']

    def __str__(self):
        return f"{self.profile.full_name} - {self.category} {self.display_order}"


class Application(models.Model):
    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    
    # Stats
    height_cm = models.IntegerField()
    shoe_size_eu = models.FloatField()

    # Digitals (4 required)
    digital_1_headshot = models.ImageField(upload_to='applications/digitals/')
    digital_2_fullbody = models.ImageField(upload_to='applications/digitals/')
    digital_3_profile = models.ImageField(upload_to='applications/digitals/')
    digital_4_waistup = models.ImageField(upload_to='applications/digitals/')

    submitted_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Application: {self.full_name}"


class BookingRequest(models.Model):
    client_name = models.CharField(max_length=255)
    brand = models.CharField(max_length=255)
    date = models.DateField()
    models_requested = models.ManyToManyField(Profile, related_name='bookings')
    details = models.TextField(blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.brand} Booking ({self.date})"
