from rest_framework import serializers
from .models import Course, Lesson, LessonProgress, Task


class LocalizedSerializerMixin:
    localized_fields = ()

    def to_representation(self, instance):
        data = super().to_representation(instance)
        request = self.context.get("request")
        language = request.query_params.get("lang", "ar") if request else "ar"
        if language not in {"en", "ur"}:
            return data

        for field in self.localized_fields:
            translated = getattr(instance, f"{field}_{language}", "")
            if translated:
                data[field] = translated
        return data


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'


class LessonOutlineSerializer(LocalizedSerializerMixin, serializers.ModelSerializer):
    completed = serializers.SerializerMethodField()
    localized_fields = ("title",)

    class Meta:
        model = Lesson
        fields = ("id", "title", "position", "duration_minutes", "completed")

    def get_completed(self, lesson):
        completed_ids = self.context.get("completed_lesson_ids", set())
        return lesson.id in completed_ids


class CourseSerializer(LocalizedSerializerMixin, serializers.ModelSerializer):
    lessons = LessonOutlineSerializer(many=True, read_only=True)
    lesson_count = serializers.IntegerField(read_only=True)
    students_count = serializers.IntegerField(read_only=True)
    enrolled = serializers.BooleanField(read_only=True)
    localized_fields = ("title", "subtitle", "description", "category", "instructor")

    class Meta:
        model = Course
        fields = (
            "id",
            "slug",
            "title",
            "subtitle",
            "description",
            "category",
            "instructor",
            "level",
            "duration_hours",
            "accent",
            "featured",
            "lesson_count",
            "students_count",
            "enrolled",
            "lessons",
        )


class LessonContentSerializer(LocalizedSerializerMixin, serializers.ModelSerializer):
    completed = serializers.SerializerMethodField()
    localized_fields = ("title", "content")

    class Meta:
        model = Lesson
        fields = ("id", "title", "content", "position", "duration_minutes", "completed")

    def get_completed(self, lesson):
        request = self.context.get("request")
        return bool(
            request
            and request.user.is_authenticated
            and LessonProgress.objects.filter(user=request.user, lesson=lesson).exists()
        )