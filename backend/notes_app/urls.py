from django.urls import path
from notes_app.views import RegisterView, LoginView, NotesAPIView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path("register/", RegisterView.as_view()),
    path("login/", LoginView.as_view()),

    path("notes/", NotesAPIView.as_view()),          
    path("notes/<int:pk>/", NotesAPIView.as_view()),

    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh")
]
