from django.contrib import admin
from .models import Course, Enrollment, Lesson, LessonProgress, Task


class LessonInline(admin.TabularInline):
    model = Lesson
    extra = 1


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "instructor", "is_published", "featured")
    list_filter = ("category", "level", "is_published", "featured")
    search_fields = ("title", "subtitle", "instructor")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [LessonInline]


admin.site.register((Task, Enrollment, LessonProgress))
