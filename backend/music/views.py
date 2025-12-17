from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from .models import Song
from .serializers import SongSerializer, SongListSerializer


class SongViewSet(viewsets.ModelViewSet):
    
    queryset = Song.objects.all().select_related('artist', 'artist__user')
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['genre', 'artist']
    search_fields = ['title', 'artist__artist_name']
    ordering_fields = ['created_at', 'plays_count', 'release_date', 'title']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.action == 'list':
            return SongListSerializer
        return SongSerializer
    
    def perform_create(self, serializer):
        
        # Obtener el perfil de artista del usuario
        artist_profile = self.request.user.artist_profile
        serializer.save(artist=artist_profile)
    
    @action(detail=True, methods=['post'])
    def play(self, request, pk=None):
        
        song = self.get_object()
        song.plays_count += 1
        song.save()
        return Response({'plays_count': song.plays_count})
    
    @action(detail=False, methods=['get'])
    def recent(self, request):
        
        songs = self.get_queryset()[:20]
        serializer = self.get_serializer(songs, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def popular(self, request):
        
        songs = self.get_queryset().order_by('-plays_count')[:20]
        serializer = self.get_serializer(songs, many=True)
        return Response(serializer.data)