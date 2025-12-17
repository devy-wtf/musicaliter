from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from store.views import MerchViewSet
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView


from users.views import UserViewSet, RegisterView
from artists.views import ArtistProfileViewSet
from music.views import SongViewSet
from community.views import DiscussionViewSet  
from shows.views import ShowViewSet


router = DefaultRouter()
router.register(r'users', UserViewSet, basename='user')
router.register(r'artists', ArtistProfileViewSet, basename='artist')
router.register(r'songs', SongViewSet, basename='song')
router.register(r'discussions', DiscussionViewSet, basename='discussion')
router.register(r'merch', MerchViewSet, basename='merch')
router.register(r'shows', ShowViewSet, basename='show')

urlpatterns = [
    
    path('admin/', admin.site.urls),
    
    
    path('api/auth/register/', RegisterView.as_view(), name='register'),
    path('api/auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    
    path('api/', include(router.urls)),
]


if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)