from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfileViewSet, MediaGalleryViewSet, ApplicationViewSet, BookingRequestViewSet

router = DefaultRouter()
router.register(r'profiles', ProfileViewSet)
router.register(r'gallery', MediaGalleryViewSet)
router.register(r'applications', ApplicationViewSet)
router.register(r'bookings', BookingRequestViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
