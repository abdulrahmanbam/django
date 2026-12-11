import json
from json import JSONDecodeError

from django.contrib.auth import authenticate, get_user_model, login, logout
from django.core.validators import EmailValidator
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db.models import BooleanField, Count, Exists, OuterRef, Q, Value
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, render
from django.views.decorators.csrf import csrf_protect, ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST
from rest_framework import status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import Course, Enrollment, Lesson, LessonProgress, Task
from .serializers import CourseSerializer, LessonContentSerializer, TaskSerializer

User = get_user_model()


@ensure_csrf_cookie
def home(request):
    return render(request, "api/index.html")


def _read_json(request):
    try:
        payload = json.loads(request.body)
    except (JSONDecodeError, UnicodeDecodeError):
        return None
    return payload if isinstance(payload, dict) else None


def _user_payload(user):
    return {
        "id": user.pk,
        "username": user.get_username(),
        "email": user.email,
    }


def _api_error(code, message, status_code):
    return JsonResponse(
        {"error_code": code, "error": message},
        status=status_code,
    )


@csrf_protect
@require_POST
def register(request):
    payload = _read_json(request)
    if payload is None:
        return _api_error("invalid_json", "أرسل بيانات صحيحة بصيغة JSON.", 400)

    username = payload.get("username")
    email = payload.get("email")
    password = payload.get("password")
    if not all(isinstance(value, str) for value in (username, email, password)):
        return _api_error("required_fields", "اسم المستخدم والبريد وكلمة المرور مطلوبة.", 400)

    username, email = username.strip(), email.strip().lower()
    if not username or not email or not password:
        return _api_error("blank_fields", "لا يمكن ترك أي حقل فارغًا.", 400)
    if User.objects.filter(username__iexact=username).exists():
        return _api_error("username_exists", "اسم المستخدم مستخدم بالفعل.", 400)
    if User.objects.filter(email__iexact=email).exists():
        return _api_error("email_exists", "هذا البريد مسجل بالفعل.", 400)

    user = User(username=username, email=email)
    try:
        EmailValidator()(email)
        user.full_clean(exclude=["password"], validate_unique=False)
        validate_password(password, user)
    except ValidationError as error:
        return _api_error("invalid_registration", " ".join(error.messages), 400)

    try:
        user.set_password(password)
        user.save()
    except ValidationError as error:
        return _api_error("invalid_registration", " ".join(error.messages), 400)
    login(request, user)
    return JsonResponse({"user": _user_payload(user)}, status=201)


@csrf_protect
@require_POST
def login_view(request):
    payload = _read_json(request)
    if payload is None:
        return _api_error("invalid_json", "أرسل بيانات صحيحة بصيغة JSON.", 400)

    username = payload.get("username")
    password = payload.get("password")
    if not isinstance(username, str) or not isinstance(password, str):
        return _api_error("required_fields", "اسم المستخدم وكلمة المرور مطلوبان.", 400)

    user = authenticate(request, username=username.strip(), password=password)
    if user is None:
        return _api_error("invalid_credentials", "اسم المستخدم أو كلمة المرور غير صحيحة.", 401)
    login(request, user)
    return JsonResponse({"user": _user_payload(user)})


@csrf_protect
@require_POST
def logout_view(request):
    if not request.user.is_authenticated:
        return _api_error("login_required", "سجّل الدخول أولًا.", 401)
    logout(request)
    return JsonResponse({"logged_out": True})


@require_GET
def current_user(request):
    if not request.user.is_authenticated:
        return JsonResponse({"authenticated": False})
    return JsonResponse({"authenticated": True, "user": _user_payload(request.user)})


@api_view(["GET"])
@permission_classes([AllowAny])
def course_categories(request):
    courses = Course.objects.filter(is_published=True)
    query = request.query_params.get("q", "").strip()
    if query:
        courses = _search_courses(courses, query)
    language = request.query_params.get("lang", "ar")
    categories = set()
    for arabic, english, urdu in courses.values_list("category", "category_en", "category_ur"):
        translated = {"ar": arabic, "en": english, "ur": urdu}.get(language, arabic)
        categories.add(translated or arabic)
    return Response(sorted(categories, key=str.casefold))


def _search_courses(queryset, query):
    search = Q()
    for field in (
        "title",
        "subtitle",
        "description",
        "instructor",
        "title_en",
        "subtitle_en",
        "description_en",
        "instructor_en",
        "title_ur",
        "subtitle_ur",
        "description_ur",
        "instructor_ur",
    ):
        search |= Q(**{f"{field}__icontains": query})
    return queryset.filter(search)


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer


class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CourseSerializer
    lookup_field = "slug"

    def get_queryset(self):
        queryset = Course.objects.filter(is_published=True).annotate(
            lesson_count=Count("lessons", distinct=True),
            students_count=Count("enrollments", distinct=True),
        )
        if self.request.user.is_authenticated:
            queryset = queryset.annotate(
                enrolled=Exists(
                    Enrollment.objects.filter(user=self.request.user, course=OuterRef("pk"))
                )
            )
        else:
            queryset = queryset.annotate(enrolled=Value(False, output_field=BooleanField()))
        query = self.request.query_params.get("q", "").strip()
        category = self.request.query_params.get("category", "").strip()
        if query:
            queryset = _search_courses(queryset, query)
        if category and category not in {"الكل", "All", "سب"}:
            queryset = queryset.filter(
                Q(category=category) | Q(category_en=category) | Q(category_ur=category)
            )
        return queryset.prefetch_related("lessons")

    def get_serializer_context(self):
        context = super().get_serializer_context()
        if self.request.user.is_authenticated:
            context["completed_lesson_ids"] = set(
                LessonProgress.objects.filter(user=self.request.user).values_list(
                    "lesson_id", flat=True
                )
            )
        return context

    @action(detail=True, methods=["post"], permission_classes=[IsAuthenticated])
    def enroll(self, request, slug=None):
        course = get_object_or_404(self.filter_queryset(self.get_queryset()), slug=slug)
        self.check_object_permissions(request, course)
        _, created = Enrollment.objects.get_or_create(user=request.user, course=course)
        return Response(
            {"enrolled": True, "created": created, "course": course.slug},
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def mine(self, request):
        queryset = self.get_queryset().filter(enrollments__user=request.user)
        serializer = self.get_serializer(queryset.distinct(), many=True)
        return Response(serializer.data)


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def lesson_view(request, course_slug, lesson_id):
    course = get_object_or_404(Course, slug=course_slug, is_published=True)
    if not Enrollment.objects.filter(user=request.user, course=course).exists():
        return Response(
            {
                "error_code": "enrollment_required",
                "detail": "يجب التسجيل في الدورة أولًا.",
            },
            status=status.HTTP_403_FORBIDDEN,
        )

    lesson = get_object_or_404(Lesson, pk=lesson_id, course=course)
    if request.method == "POST":
        LessonProgress.objects.get_or_create(user=request.user, lesson=lesson)
        return Response({"completed": True})

    serializer = LessonContentSerializer(lesson, context={"request": request})
    return Response(serializer.data)