from django.db import models
from django.conf import settings
from django.utils import timezone
from django.utils.text import slugify


class Task(models.Model):
    title = models.CharField(max_length=200)
    done = models.BooleanField(default=False)


class Course(models.Model):
    class Level(models.TextChoices):
        BEGINNER = "beginner", "مبتدئ"
        INTERMEDIATE = "intermediate", "متوسط"
        ADVANCED = "advanced", "متقدم"

    title = models.CharField(max_length=160)
    title_en = models.CharField(max_length=160, blank=True, help_text="Course title in English.")
    title_ur = models.CharField(max_length=160, blank=True, help_text="Course title in Urdu.")
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    subtitle = models.CharField(max_length=220)
    subtitle_en = models.CharField(max_length=220, blank=True, help_text="Course subtitle in English.")
    subtitle_ur = models.CharField(max_length=220, blank=True, help_text="Course subtitle in Urdu.")
    description = models.TextField()
    description_en = models.TextField(blank=True, help_text="Course description in English.")
    description_ur = models.TextField(blank=True, help_text="Course description in Urdu.")
    category = models.CharField(max_length=60, db_index=True)
    category_en = models.CharField(max_length=60, blank=True, help_text="Category in English.")
    category_ur = models.CharField(max_length=60, blank=True, help_text="Category in Urdu.")
    instructor = models.CharField(max_length=120)
    instructor_en = models.CharField(max_length=120, blank=True, help_text="Instructor name in English.")
    instructor_ur = models.CharField(max_length=120, blank=True, help_text="Instructor name in Urdu.")
    level = models.CharField(max_length=20, choices=Level.choices, default=Level.BEGINNER)
    duration_hours = models.PositiveSmallIntegerField(default=1)
    accent = models.CharField(max_length=20, default="violet")
    featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-featured", "-created_at")

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title, allow_unicode=True)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Lesson(models.Model):
    course = models.ForeignKey(Course, related_name="lessons", on_delete=models.CASCADE)
    title = models.CharField(max_length=180)
    title_en = models.CharField(max_length=180, blank=True, help_text="Lesson title in English.")
    title_ur = models.CharField(max_length=180, blank=True, help_text="Lesson title in Urdu.")
    content = models.TextField()
    content_en = models.TextField(blank=True, help_text="Lesson content in English.")
    content_ur = models.TextField(blank=True, help_text="Lesson content in Urdu.")
    position = models.PositiveSmallIntegerField()
    duration_minutes = models.PositiveSmallIntegerField(default=10)

    class Meta:
        ordering = ("position",)
        constraints = [
            models.UniqueConstraint(fields=("course", "position"), name="unique_course_lesson_position")
        ]

    def __str__(self):
        return f"{self.course.title}: {self.title}"


class Enrollment(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, related_name="course_enrollments", on_delete=models.CASCADE
    )
    course = models.ForeignKey(Course, related_name="enrollments", on_delete=models.CASCADE)
    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-enrolled_at",)
        constraints = [
            models.UniqueConstraint(fields=("user", "course"), name="unique_user_course_enrollment")
        ]

    def __str__(self):
        return f"{self.user} — {self.course}"


class LessonProgress(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, related_name="lesson_progress", on_delete=models.CASCADE
    )
    lesson = models.ForeignKey(Lesson, related_name="progress_records", on_delete=models.CASCADE)
    completed_at = models.DateTimeField(default=timezone.now)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=("user", "lesson"), name="unique_user_lesson_progress")
        ]

    def __str__(self):
        return f"{self.user} completed {self.lesson}"