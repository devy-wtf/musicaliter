from django.db import models
from django.conf import settings

class Show(models.Model):
    artist = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    name = models.CharField(max_length=200, verbose_name="Nombre del Show")
    description = models.TextField(verbose_name="Descripción")
    location = models.CharField(max_length=200, verbose_name="Lugar/Venue")
    
    datetime = models.DateTimeField(verbose_name="Fecha y Hora")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} by {self.artist.username}"
    
    class Meta:
        ordering = ['datetime'] 