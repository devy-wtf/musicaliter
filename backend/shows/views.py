from rest_framework import viewsets, permissions
from .models import Show
from .serializers import ShowSerializer

class ShowViewSet(viewsets.ModelViewSet):
   
    queryset = Show.objects.all().order_by('datetime')
    serializer_class = ShowSerializer

    def get_permissions(self):
       
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(artist=self.request.user)