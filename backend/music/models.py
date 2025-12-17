from django.db import models
from artists.models import ArtistProfile


class Song(models.Model):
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
    
    artist = models.ForeignKey(
        ArtistProfile,
        on_delete=models.CASCADE,
        related_name='songs'
    )
    title = models.CharField(max_length=200)
    audio_file = models.FileField(upload_to='songs/')
    cover_image = models.ImageField(
        upload_to='covers/',
        null=True,
        blank=True
    )
    duration = models.IntegerField(help_text='Duration in seconds')
    genre = models.CharField(
        max_length=50,
        choices=GENRE_CHOICES,
        default='other'
    )
    release_date = models.DateField()
    plays_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Song'
        verbose_name_plural = 'Songs'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.artist.artist_name}"