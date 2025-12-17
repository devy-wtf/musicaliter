from django.contrib import admin
from .models import Discussion, DiscussionComment


@admin.register(Discussion)
class DiscussionAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'author', 'likes_count', 'replies_count', 'created_at']
    list_filter = ['category', 'created_at']
    search_fields = ['title', 'content', 'author__username']
    ordering = ['-created_at']
    readonly_fields = ['likes_count', 'replies_count', 'created_at', 'updated_at']


@admin.register(DiscussionComment)
class DiscussionCommentAdmin(admin.ModelAdmin):
    list_display = ['discussion', 'author', 'created_at']
    list_filter = ['created_at']
    search_fields = ['content', 'author__username', 'discussion__title']
    ordering = ['-created_at']