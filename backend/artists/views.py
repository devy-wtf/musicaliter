from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from .models import ArtistProfile
from .serializers import ArtistProfileSerializer, ArtistProfileListSerializer


class ArtistProfileViewSet(viewsets.ModelViewSet):
   
    queryset = ArtistProfile.objects.all()
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return ArtistProfileListSerializer
        return ArtistProfileSerializer
    
    def perform_create(self, serializer):
       
        serializer.save(user=self.request.user)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        
        try:
            profile = ArtistProfile.objects.get(user=request.user)
            serializer = self.get_serializer(profile)
            return Response(serializer.data)
        except ArtistProfile.DoesNotExist:
            return Response(
                {"detail": "Artist profile not found"},
                status=status.HTTP_404_NOT_FOUND
            )
    
    @action(detail=True, methods=['get'])
    def songs(self, request, pk=None):
        
        artist = self.get_object()
        songs = artist.songs.all()
        from music.serializers import SongListSerializer
        serializer = SongListSerializer(songs, many=True)
        return Response(serializer.data)