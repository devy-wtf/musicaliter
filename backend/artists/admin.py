from django.contrib import admin
from .models import ArtistProfile


@admin.register(ArtistProfile)
class ArtistProfileAdmin(admin.ModelAdmin):
    list_display = ['artist_name', 'user', 'genre', 'created_at']
    list_filter = ['genre', 'created_at']
    search_fields = ['artist_name', 'user__email', 'user__username']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('user', 'artist_name', 'bio')
        }),
        ('Profile Details', {
            'fields': ('profile_image', 'genre')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )