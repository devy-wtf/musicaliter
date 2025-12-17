from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from .models import Discussion, DiscussionComment
from .serializers import (
    DiscussionSerializer,
    DiscussionListSerializer,
    DiscussionCommentSerializer
)


class DiscussionViewSet(viewsets.ModelViewSet):
  
    queryset = Discussion.objects.all()
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return DiscussionListSerializer
        return DiscussionSerializer
    
    def perform_create(self, serializer):
        """Crear discusión con el usuario actual como autor"""
        serializer.save(author=self.request.user)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def like(self, request, pk=None):
        
        discussion = self.get_object()
        discussion.likes_count += 1
        discussion.save()
        return Response({'likes_count': discussion.likes_count})
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def add_comment(self, request, pk=None):
        
        discussion = self.get_object()
        serializer = DiscussionCommentSerializer(data=request.data)
        
        if serializer.is_valid():
            serializer.save(
                author=request.user,
                discussion=discussion
            )
            
            discussion.replies_count += 1
            discussion.save()
            
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'])
    def recent(self, request):
        """Obtener discusiones recientes"""
        discussions = self.get_queryset()[:10]
        serializer = self.get_serializer(discussions, many=True)
        return Response(serializer.data)


class DiscussionCommentViewSet(viewsets.ModelViewSet):
   
    queryset = DiscussionComment.objects.all()
    serializer_class = DiscussionCommentSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)