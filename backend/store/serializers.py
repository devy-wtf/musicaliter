from rest_framework import serializers
from .models import Merch

class MerchSerializer(serializers.ModelSerializer):
    artist_name = serializers.ReadOnlyField(source='artist.username')

    class Meta:
        model = Merch
        fields = ['id', 'artist', 'artist_name', 'name', 'description', 'price', 'created_at']
        read_only_fields = ['artist']