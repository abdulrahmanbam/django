from rest_framework.routers import DefaultRouter
from django.urls import path
from .views import (
    CourseViewSet,
    TaskViewSet,
    course_categories,
    current_user,
    lesson_view,
    login_view,
    logout_view,
    register,
)

router = DefaultRouter()
router.register('tasks', TaskViewSet)
router.register("courses", CourseViewSet, basename="course")

urlpatterns = [
    path("auth/register/", register, name="api-register"),
    path("auth/login/", login_view, name="api-login"),
    path("auth/logout/", logout_view, name="api-logout"),
    path("auth/me/", current_user, name="api-current-user"),
    path("categories/", course_categories, name="api-course-categories"),
    path(
        "courses/<slug:course_slug>/lessons/<int:lesson_id>/",
        lesson_view,
        name="api-lesson",
    ),
] + router.urls