from rest_framework import serializers
from .models import Song
from artists.serializers import ArtistProfileListSerializer


class SongSerializer(serializers.ModelSerializer):
    """Serializer completo para canciones"""
    artist = ArtistProfileListSerializer(read_only=True)
    artist_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = Song
        fields = [
            'id',
            'artist',
            'artist_id',
            'title',
            'audio_file',
            'cover_image',
            'duration',
            'genre',
            'release_date',
            'plays_count',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'plays_count', 'created_at', 'updated_at']


class SongListSerializer(serializers.ModelSerializer):
    """Serializer simplificado para listas de canciones"""
    artist_name = serializers.CharField(source='artist.artist_name', read_only=True)
    
    class Meta:
        model = Song
        fields = [
            'id',
            'title',
            'artist_name',
            'genre',
            'cover_image',
            'duration',
            'plays_count',
            'release_date'
        ]
        read_only_fields = ['id', 'plays_count']