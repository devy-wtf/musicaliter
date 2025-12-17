from rest_framework import serializers
from .models import ArtistProfile
from users.serializers import UserSerializer


class ArtistProfileSerializer(serializers.ModelSerializer):
    """Serializer para el perfil de artista"""
    user = UserSerializer(read_only=True)
    user_id = serializers.IntegerField(write_only=True, required=False)
    
    class Meta:
        model = ArtistProfile
        fields = [
            'id', 
            'user', 
            'user_id',
            'artist_name', 
            'bio', 
            'profile_image', 
            'genre', 
            'created_at', 
            'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ArtistProfileListSerializer(serializers.ModelSerializer):
    """Serializer simplificado para listas de artistas"""
    user_email = serializers.EmailField(source='user.email', read_only=True)
    
    class Meta:
        model = ArtistProfile
        fields = ['id', 'artist_name', 'genre', 'profile_image', 'user_email', 'created_at']
        read_only_fields = ['id', 'created_at']