from django.core.management.base import BaseCommand

from api.models import Course, Lesson


COURSES = [
    {
        "slug": "python-from-zero",
        "title": "بايثون من الصفر",
        "subtitle": "اكتب أول برنامج لك وافهم أساسيات البرمجة",
        "description": "مسار عملي لتعلّم بايثون خطوة بخطوة، من المتغيرات وحتى بناء مشروع صغير قابل للاستخدام.",
        "category": "البرمجة",
        "instructor": "سارة العتيبي",
        "level": Course.Level.BEGINNER,
        "duration_hours": 8,
        "accent": "violet",
        "featured": True,
        "lessons": [
            ("مرحبًا بك في بايثون", "تعرّف على لغة بايثون، تثبيت الأدوات، وتشغيل أول برنامج.", 12),
            ("المتغيرات وأنواع البيانات", "تعلّم تخزين النصوص والأرقام والقيم المنطقية.", 18),
            ("الشروط والحلقات", "استخدم if وfor وwhile للتحكم في تنفيذ البرنامج.", 24),
            ("الدوال ومشروعك الأول", "قسّم برنامجك إلى دوال وأنشئ تطبيق قائمة مهام بسيطًا.", 35),
        ],
    },
    {
        "slug": "modern-web-design",
        "title": "تصميم واجهات ويب عصرية",
        "subtitle": "حوّل الأفكار إلى صفحات أنيقة ومتجاوبة",
        "description": "تعلّم مبادئ التصميم، بناء التخطيطات، واختيار الألوان والخطوط لتصميم واجهات سهلة الاستخدام.",
        "category": "التصميم",
        "instructor": "ليان الحربي",
        "level": Course.Level.BEGINNER,
        "duration_hours": 6,
        "accent": "orange",
        "featured": True,
        "lessons": [
            ("أساسيات تجربة المستخدم", "ابدأ بفهم احتياجات المستخدم قبل رسم الواجهة.", 16),
            ("الألوان والطباعة", "أنشئ لوحة ألوان متناسقة واختر خطوطًا واضحة.", 21),
            ("التصميم المتجاوب", "رتّب المحتوى ليناسب الجوال والكمبيوتر.", 28),
        ],
    },
    {
        "slug": "javascript-interactive-web",
        "title": "JavaScript للويب التفاعلي",
        "subtitle": "أضف الحركة والتفاعل إلى صفحاتك",
        "description": "تعلّم أساسيات JavaScript والتعامل مع عناصر الصفحة وطلبات API لبناء تجربة ويب تفاعلية.",
        "category": "البرمجة",
        "instructor": "عمر القحطاني",
        "level": Course.Level.INTERMEDIATE,
        "duration_hours": 10,
        "accent": "blue",
        "featured": True,
        "lessons": [
            ("المتغيرات والدوال", "اكتب تعليمات JavaScript منظمة وقابلة لإعادة الاستخدام.", 22),
            ("التعامل مع الصفحة", "استهدف عناصر HTML وغيّر محتواها بأمان.", 26),
            ("الاتصال بالـAPI", "اجلب بيانات JSON واعرضها في واجهة المستخدم.", 32),
        ],
    },
    {
        "slug": "data-analysis-with-python",
        "title": "تحليل البيانات باستخدام بايثون",
        "subtitle": "اكتشف القصص المخفية داخل البيانات",
        "description": "مقدمة تطبيقية لتنظيف البيانات وقراءتها واستخراج مؤشرات واضحة تساعدك على اتخاذ القرار.",
        "category": "البيانات",
        "instructor": "نورة السالم",
        "level": Course.Level.INTERMEDIATE,
        "duration_hours": 7,
        "accent": "mint",
        "featured": False,
        "lessons": [
            ("فهم البيانات", "تعرّف على أنواع البيانات والأسئلة التي يمكن أن تجيب عنها.", 18),
            ("تنظيف الجداول", "تعامل مع القيم الناقصة والتكرار بطريقة منظمة.", 25),
            ("عرض النتائج", "لخّص النتائج بصريًا واكتب استنتاجات مفيدة.", 30),
        ],
    },
    {
        "slug": "digital-marketing-basics",
        "title": "أساسيات التسويق الرقمي",
        "subtitle": "ابنِ خطة تسويق واضحة لمشروعك",
        "description": "تعرّف على الجمهور المستهدف، قنوات التسويق، وطرق قياس أداء الحملات الرقمية.",
        "category": "الأعمال",
        "instructor": "مازن الشمري",
        "level": Course.Level.BEGINNER,
        "duration_hours": 5,
        "accent": "rose",
        "featured": False,
        "lessons": [
            ("تحديد الجمهور", "ارسم صورة واضحة للأشخاص الذين تريد الوصول إليهم.", 17),
            ("اختيار القنوات", "قارن بين القنوات الرقمية واختر الأنسب لهدفك.", 20),
            ("قياس النتائج", "تابع مؤشرات الأداء وحسّن خطتك بناءً على البيانات.", 24),
        ],
    },
    {
        "slug": "ai-tools-for-work",
        "title": "أدوات الذكاء الاصطناعي للعمل",
        "subtitle": "استخدم الأدوات الحديثة بوعي وفعالية",
        "description": "نظرة عملية على استخدام أدوات الذكاء الاصطناعي في البحث والكتابة وتنظيم العمل مع التحقق من النتائج.",
        "category": "الذكاء الاصطناعي",
        "instructor": "ريم الدوسري",
        "level": Course.Level.BEGINNER,
        "duration_hours": 4,
        "accent": "cyan",
        "featured": False,
        "lessons": [
            ("كيف تعمل الأدوات التوليدية؟", "افهم قدرات الأدوات وحدودها قبل الاعتماد عليها.", 15),
            ("كتابة تعليمات فعالة", "حوّل طلبك إلى تعليمات واضحة قابلة للتحسين.", 21),
            ("التحقق والاستخدام المسؤول", "راجع المخرجات واحمِ بياناتك أثناء الاستخدام.", 22),
        ],
    },
]


class Command(BaseCommand):
    help = "Create or update the sample academy courses and lessons."

    def handle(self, *args, **options):
        lesson_total = 0
        for data in COURSES:
            lesson_data = data["lessons"]
            defaults = {key: value for key, value in data.items() if key != "lessons"}
            course, _ = Course.objects.update_or_create(
                slug=data["slug"], defaults=defaults
            )
            for position, (title, content, duration) in enumerate(lesson_data, start=1):
                Lesson.objects.update_or_create(
                    course=course,
                    position=position,
                    defaults={
                        "title": title,
                        "content": content,
                        "duration_minutes": duration,
                    },
                )
                lesson_total += 1
        self.stdout.write(
            self.style.SUCCESS(
                f"Ready: {len(COURSES)} sample courses and {lesson_total} lessons."
            )
        )
