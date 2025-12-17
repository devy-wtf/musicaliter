from django.db import models
from django.conf import settings


class Discussion(models.Model):
    """
    Modelo para discusiones de la comunidad
    """
    CATEGORY_CHOICES = [
        ('debate', 'Debate'),
        ('teoria', 'Teoría Musical'),
        ('recomendaciones', 'Recomendaciones'),
        ('produccion', 'Producción'),
        ('historia', 'Historia'),
        ('general', 'General'),
    ]
    
    title = models.CharField(max_length=200)
    content = models.TextField()
    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default='general'
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='discussions'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    likes_count = models.IntegerField(default=0)
    replies_count = models.IntegerField(default=0)
    
    class Meta:
        verbose_name = 'Discussion'
        verbose_name_plural = 'Discussions'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title


class DiscussionComment(models.Model):
    """
    Modelo para comentarios en discusiones
    """
    discussion = models.ForeignKey(
        Discussion,
        on_delete=models.CASCADE,
        related_name='comments'
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='discussion_comments'
    )
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = 'Comment'
        verbose_name_plural = 'Comments'
        ordering = ['created_at']
    
    def __str__(self):
        return f"Comment by {self.author.username} on {self.discussion.title}"