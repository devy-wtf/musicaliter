from django.db import models
from django.conf import settings


class ArtistProfile(models.Model):
    GENRE_CHOICES = [
        ('rock', 'Rock'),
        ('pop', 'Pop'),
        ('jazz', 'Jazz'),
        ('classical', 'Classical'),
        ('electronic', 'Electronic'),
        ('hip_hop', 'Hip Hop'),
        ('reggae', 'Reggae'),
        ('country', 'Country'),
        ('blues', 'Blues'),
        ('indie', 'Indie'),
        ('alternative', 'Alternative'),
        ('folk', 'Folk'),
        ('other', 'Other'),
    ]
    
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='artist_profile'
    )
    artist_name = models.CharField(max_length=100, unique=True)
    bio = models.TextField(blank=True, max_length=500)
    profile_image = models.ImageField(
        upload_to='profiles/',
        null=True,
        blank=True
    )
    genre = models.CharField(
        max_length=50,
        choices=GENRE_CHOICES,
        default='other'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Artist Profile'
        verbose_name_plural = 'Artist Profiles'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.artist_name