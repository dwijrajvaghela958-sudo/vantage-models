import django_filters
from .models import Profile

class ProfileFilter(django_filters.FilterSet):
    min_height = django_filters.NumberFilter(field_name="height_cm", lookup_expr='gte')
    max_height = django_filters.NumberFilter(field_name="height_cm", lookup_expr='lte')
    
    class Meta:
        model = Profile
        fields = ['agency_category', 'gender', 'hair_color', 'eye_color', 'status']
