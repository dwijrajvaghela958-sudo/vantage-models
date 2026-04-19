import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import Profile, MediaGallery
from django.core.files.base import ContentFile
import urllib.request

MOCK_MODELS = [
    { 'name': 'ALEXA Y.', 'height_cm': 178, 'gender': 'FEMALE', 'cat': 'EDITORIAL', 'bust': 81, 'waist': 61, 'hips': 86, 'shoe': 39, 'hair': 'Brown', 'eyes': 'Hazel', 'img': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80' },
    { 'name': 'JORDAN M.', 'height_cm': 188, 'gender': 'MALE', 'cat': 'RUNWAY', 'bust': 96, 'waist': 76, 'hips': 96, 'shoe': 44, 'hair': 'Black', 'eyes': 'Brown', 'img': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80' },
    { 'name': 'SOPHIA K.', 'height_cm': 175, 'gender': 'FEMALE', 'cat': 'COMMERCIAL', 'bust': 86, 'waist': 66, 'hips': 91, 'shoe': 38, 'hair': 'Blonde', 'eyes': 'Blue', 'img': 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80' },
    { 'name': 'ELIAS R.', 'height_cm': 185, 'gender': 'MALE', 'cat': 'EDITORIAL', 'bust': 101, 'waist': 81, 'hips': 101, 'shoe': 43.5, 'hair': 'Brown', 'eyes': 'Green', 'img': 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80' },
]

for m in MOCK_MODELS:
    profile, created = Profile.objects.get_or_create(
        full_name=m['name'],
        defaults=dict(
            agency_category=m['cat'],
            gender=m['gender'],
            height_cm=m['height_cm'],
            bust_chest_cm=m['bust'],
            waist_cm=m['waist'],
            hips_cm=m['hips'],
            shoe_size_eu=m['shoe'],
            eye_color=m['eyes'],
            hair_color=m['hair']
        )
    )
    if created:
        try:
            req = urllib.request.Request(m['img'], headers={'User-Agent': 'Mozilla/5.0'})
            res = urllib.request.urlopen(req)
            media = profile.gallery.create(category='PORTFOLIO', display_order=1)
            media.image.save(f"{m['name'].replace(' ', '_').replace('.', '')}.jpg", ContentFile(res.read()))
            print(f"Created {m['name']}")
        except Exception as e:
            print(f"Failed to download image for {m['name']}: {e}")
