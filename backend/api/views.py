from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django.http import HttpResponse
from .models import Profile, MediaGallery, Application, BookingRequest
from .serializers import ProfileSerializer, MediaGallerySerializer, ApplicationSerializer, BookingRequestSerializer
from .filters import ProfileFilter
from django_filters.rest_framework import DjangoFilterBackend
import io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_class = ProfileFilter

    @action(detail=True, methods=['get'])
    def comp_card(self, request, pk=None):
        profile = self.get_object()
        
        buffer = io.BytesIO()
        p = canvas.Canvas(buffer, pagesize=letter)
        
        # Title
        p.setFont("Helvetica-Bold", 24)
        p.drawCentredString(300, 750, f"VANTAGE MODELS | {profile.full_name}")
        
        # Stats
        p.setFont("Helvetica", 12)
        stats = (f"HEIGHT: {profile.height_cm}cm / {profile.height_in}\" • "
                 f"BUST/CHEST: {profile.bust_chest_in}\" • "
                 f"WAIST: {profile.waist_in}\" • "
                 f"HIPS: {profile.hips_in}\" • "
                 f"SHOES: {profile.shoe_size_eu} • "
                 f"HAIR: {profile.hair_color} • "
                 f"EYES: {profile.eye_color}")
        p.drawCentredString(300, 720, stats)
        
        # Top 4 photos
        gallery = profile.gallery.all().order_by('display_order')[:4]
        
        x_positions = [60, 320, 60, 320]
        y_positions = [420, 420, 130, 130]
        
        for idx, media in enumerate(gallery):
            try:
                p.drawImage(media.image.path, x_positions[idx], y_positions[idx], width=200, height=266, preserveAspectRatio=True)
            except Exception:
                pass
                
        p.showPage()
        p.save()
        
        pdf = buffer.getvalue()
        buffer.close()
        
        response = HttpResponse(pdf, content_type='application/pdf')
        response['Content-Disposition'] = f'inline; filename="comp_card_{profile.id}.pdf"'
        return response

class MediaGalleryViewSet(viewsets.ModelViewSet):
    queryset = MediaGallery.objects.all()
    serializer_class = MediaGallerySerializer

class ApplicationViewSet(viewsets.ModelViewSet):
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer

class BookingRequestViewSet(viewsets.ModelViewSet):
    queryset = BookingRequest.objects.all()
    serializer_class = BookingRequestSerializer
