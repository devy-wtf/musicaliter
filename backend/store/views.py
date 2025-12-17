from rest_framework import viewsets, permissions
from .models import Merch
from .serializers import MerchSerializer

class MerchViewSet(viewsets.ModelViewSet):
    queryset = Merch.objects.all().order_by('-created_at')
    serializer_class = MerchSerializer

    def get_permissions(self):
        
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        
        serializer.save(artist=self.request.user)