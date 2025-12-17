from django.contrib import admin
from .models import Song


@admin.register(Song)
class SongAdmin(admin.ModelAdmin):
    list_display = ['title', 'artist', 'genre', 'plays_count', 'release_date', 'created_at']
    list_filter = ['genre', 'release_date', 'created_at']
    search_fields = ['title', 'artist__artist_name']
    ordering = ['-created_at']
    readonly_fields = ['plays_count', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Song Information', {
            'fields': ('artist', 'title', 'genre', 'release_date')
        }),
        ('Files', {
            'fields': ('audio_file', 'cover_image')
        }),
        ('Metadata', {
            'fields': ('duration', 'plays_count')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )