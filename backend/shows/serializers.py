from rest_framework import serializers
from .models import Show

class ShowSerializer(serializers.ModelSerializer):
    artist_name = serializers.ReadOnlyField(source='artist.username')
    
    formatted_date = serializers.DateTimeField(source='datetime', format="%d de %B, %Y - %H:%M hrs", read_only=True)

    class Meta:
        model = Show
        fields = ['id', 'artist', 'artist_name', 'name', 'description', 'location', 'datetime', 'formatted_date']
        read_only_fields = ['artist']