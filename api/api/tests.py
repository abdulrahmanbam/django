import json

from django.contrib.auth import get_user_model
from django.test import Client, TestCase
from django.urls import reverse

from .models import Course, Enrollment, Lesson, LessonProgress


User = get_user_model()


class AcademyApiTests(TestCase):
    def setUp(self):
        self.course = Course.objects.create(
            title="أساسيات بايثون",
            title_en="Python basics",
            title_ur="پائتھن کی بنیادیں",
            slug="python-basics",
            subtitle="تعلم البرمجة",
            subtitle_en="Learn programming",
            subtitle_ur="پروگرامنگ سیکھیں",
            description="دورة تجريبية",
            description_en="A sample course",
            description_ur="ایک نمونہ کورس",
            category="البرمجة",
            category_en="Programming",
            category_ur="پروگرامنگ",
            instructor="مدرب",
            instructor_en="Instructor",
            instructor_ur="استاد",
        )
        self.lesson = Lesson.objects.create(
            course=self.course,
            title="المقدمة",
            title_en="Introduction",
            title_ur="تعارف",
            content="محتوى الدرس",
            content_en="Lesson content",
            content_ur="سبق کا مواد",
            position=1,
        )

    def test_course_catalog_is_public_and_can_be_searched(self):
        response = self.client.get(reverse("course-list"), {"q": "بايثون"})

        self.assertEqual(response.status_code, 200)
        self.assertEqual([course["slug"] for course in response.json()], ["python-basics"])

    def test_course_and_categories_are_localized_and_searchable(self):
        response = self.client.get(
            reverse("course-list"),
            {"lang": "en", "q": "Python", "category": "Programming"},
        )
        categories = self.client.get("/api/categories/?lang=ur")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()[0]["title"], "Python basics")
        self.assertEqual(response.json()[0]["category"], "Programming")
        self.assertEqual(categories.json(), ["پروگرامنگ"])

    def test_unsupported_language_falls_back_to_arabic(self):
        response = self.client.get(
            reverse("course-detail", kwargs={"slug": self.course.slug}),
            {"lang": "fr"},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["title"], self.course.title)

    def test_registration_hashes_password_and_starts_session(self):
        response = self.client.post(
            reverse("api-register"),
            data=json.dumps(
                {
                    "username": "learner",
                    "email": "learner@example.com",
                    "password": "StrongPass!82",
                }
            ),
            content_type="application/json",
        )

        user = User.objects.get(username="learner")
        self.assertEqual(response.status_code, 201)
        self.assertNotEqual(user.password, "StrongPass!82")
        self.assertTrue(user.check_password("StrongPass!82"))
        self.assertIn("_auth_user_id", self.client.session)

    def test_enrollment_is_authenticated_and_idempotent(self):
        response = self.client.post(f"/api/courses/{self.course.slug}/enroll/")
        self.assertEqual(response.status_code, 403)

        user = User.objects.create_user(username="learner", password="StrongPass!82")
        self.client.force_login(user)
        first = self.client.post(f"/api/courses/{self.course.slug}/enroll/")
        second = self.client.post(f"/api/courses/{self.course.slug}/enroll/")

        self.assertEqual(first.status_code, 201)
        self.assertEqual(second.status_code, 200)
        self.assertEqual(Enrollment.objects.filter(user=user, course=self.course).count(), 1)

    def test_lesson_content_and_completion_require_enrollment(self):
        user = User.objects.create_user(username="learner", password="StrongPass!82")
        self.client.force_login(user)
        lesson_url = f"/api/courses/{self.course.slug}/lessons/{self.lesson.pk}/"

        self.assertEqual(self.client.get(lesson_url).status_code, 403)
        Enrollment.objects.create(user=user, course=self.course)
        lesson_response = self.client.get(lesson_url, {"lang": "ur"})
        completion_response = self.client.post(lesson_url)
        completed_response = self.client.get(lesson_url)

        self.assertEqual(lesson_response.json()["title"], "تعارف")
        self.assertEqual(lesson_response.json()["content"], "سبق کا مواد")
        self.assertEqual(completion_response.status_code, 200)
        self.assertTrue(completed_response.json()["completed"])
        self.assertEqual(LessonProgress.objects.filter(user=user, lesson=self.lesson).count(), 1)

    def test_login_requires_csrf_token(self):
        user = User.objects.create_user(username="learner", password="StrongPass!82")
        client = Client(enforce_csrf_checks=True)
        client.get("/")
        payload = json.dumps({"username": "learner", "password": "StrongPass!82"})
        response = client.post(
            reverse("api-login"), data=payload, content_type="application/json"
        )

        self.assertEqual(response.status_code, 403)
        token = client.cookies["csrftoken"].value
        response = client.post(
            reverse("api-login"),
            data=payload,
            content_type="application/json",
            HTTP_X_CSRFTOKEN=token,
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["user"]["username"], user.username)
