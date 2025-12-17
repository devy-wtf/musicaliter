from rest_framework import serializers
from .models import Discussion, DiscussionComment
from users.serializers import UserSerializer


class DiscussionCommentSerializer(serializers.ModelSerializer):
    
    author = UserSerializer(read_only=True)
    
    class Meta:
        model = DiscussionComment
        fields = ['id', 'discussion', 'author', 'content', 'created_at']
        read_only_fields = ['id', 'created_at']


class DiscussionSerializer(serializers.ModelSerializer):
    
    author = UserSerializer(read_only=True)
    author_username = serializers.CharField(source='author.username', read_only=True)
    comments = DiscussionCommentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Discussion
        fields = [
            'id',
            'title',
            'content',
            'category',
            'author',
            'author_username',
            'created_at',
            'updated_at',
            'likes_count',
            'replies_count',
            'comments'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'likes_count', 'replies_count']


class DiscussionListSerializer(serializers.ModelSerializer):
    
    author_username = serializers.CharField(source='author.username', read_only=True)
    preview = serializers.SerializerMethodField()
    
    class Meta:
        model = Discussion
        fields = [
            'id',
            'title',
            'category',
            'author_username',
            'created_at',
            'likes_count',
            'replies_count',
            'preview'
        ]
        read_only_fields = ['id', 'created_at', 'likes_count', 'replies_count']
    
    def get_preview(self, obj):
        
        return obj.content[:150] + '...' if len(obj.content) > 150 else obj.content