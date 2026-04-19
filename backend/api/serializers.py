from rest_framework import serializers
from .models import Profile, MediaGallery, Application, BookingRequest

class MediaGallerySerializer(serializers.ModelSerializer):
    thumbnail_url = serializers.SerializerMethodField()
    standard_crop_url = serializers.SerializerMethodField()

    class Meta:
        model = MediaGallery
        fields = ['id', 'image', 'category', 'display_order', 'thumbnail_url', 'standard_crop_url']

    def get_thumbnail_url(self, obj):
        request = self.context.get('request')
        try:
            url = obj.thumbnail.url
            return request.build_absolute_uri(url) if request else url
        except Exception:
            return None
        
    def get_standard_crop_url(self, obj):
        request = self.context.get('request')
        try:
            url = obj.standard_crop.url
            return request.build_absolute_uri(url) if request else url
        except Exception:
            return None


class ProfileSerializer(serializers.ModelSerializer):
    gallery = MediaGallerySerializer(many=True, read_only=True)
    height_in = serializers.ReadOnlyField()
    bust_chest_in = serializers.ReadOnlyField()
    waist_in = serializers.ReadOnlyField()
    hips_in = serializers.ReadOnlyField()

    class Meta:
        model = Profile
        fields = [
            'id', 'full_name', 'agency_category', 'gender', 'bio',
            'height_cm', 'bust_chest_cm', 'waist_cm', 'hips_cm', 'shoe_size_eu',
            'eye_color', 'hair_color', 'status', 'social_handle', 'created_at',
            'height_in', 'bust_chest_in', 'waist_in', 'hips_in', 'gallery'
        ]

class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = '__all__'

class BookingRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingRequest
        fields = '__all__'
