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

TRANSLATIONS = {
    "python-from-zero": {
        "course": {
            "title_en": "Python from Scratch",
            "title_ur": "زیرو سے پائتھن",
            "subtitle_en": "Write your first program and master the foundations",
            "subtitle_ur": "اپنا پہلا پروگرام لکھیں اور بنیادی تصورات سیکھیں",
            "description_en": "A practical, step-by-step path through Python, from variables to building a small project you can use.",
            "description_ur": "پائتھن سیکھنے کا عملی راستہ، متغیرات سے لے کر ایک چھوٹا قابلِ استعمال منصوبہ بنانے تک۔",
            "category_en": "Programming",
            "category_ur": "پروگرامنگ",
            "instructor_en": "Sara Al-Otaibi",
            "instructor_ur": "سارہ العتیبی",
        },
        "lessons": [
            {
                "title_en": "Welcome to Python",
                "content_en": "Meet Python, set up your tools, and run your first program.",
                "title_ur": "پائتھن میں خوش آمدید",
                "content_ur": "پائتھن سے تعارف حاصل کریں، ضروری اوزار تیار کریں اور اپنا پہلا پروگرام چلائیں۔",
            },
            {
                "title_en": "Variables and data types",
                "content_en": "Learn to store text, numbers, and Boolean values.",
                "title_ur": "متغیرات اور ڈیٹا کی اقسام",
                "content_ur": "متن، اعداد اور درست یا غلط کی قدروں کو محفوظ کرنا سیکھیں۔",
            },
            {
                "title_en": "Conditions and loops",
                "content_en": "Use if, for, and while to control how your program runs.",
                "title_ur": "شرائط اور لوپس",
                "content_ur": "پروگرام کے بہاؤ کو قابو کرنے کے لیے if، for اور while استعمال کریں۔",
            },
            {
                "title_en": "Functions and your first project",
                "content_en": "Organize code into functions and build a simple task-list app.",
                "title_ur": "فنکشنز اور آپ کا پہلا منصوبہ",
                "content_ur": "کوڈ کو فنکشنز میں منظم کریں اور کاموں کی ایک سادہ فہرست بنائیں۔",
            },
        ],
    },
    "modern-web-design": {
        "course": {
            "title_en": "Modern Web Interface Design",
            "title_ur": "جدید ویب انٹرفیس ڈیزائن",
            "subtitle_en": "Turn ideas into polished, responsive pages",
            "subtitle_ur": "خیالات کو خوبصورت اور ہر اسکرین کے مطابق صفحات میں بدلیں",
            "description_en": "Learn design principles, layout systems, and how to choose colors and type for clear, useful interfaces.",
            "description_ur": "ڈیزائن کے اصول، لے آؤٹ اور واضح و مفید انٹرفیس کے لیے رنگوں اور فونٹس کا انتخاب سیکھیں۔",
            "category_en": "Design",
            "category_ur": "ڈیزائن",
            "instructor_en": "Layan Al-Harbi",
            "instructor_ur": "لیان الحربی",
        },
        "lessons": [
            {
                "title_en": "User experience foundations",
                "content_en": "Understand what people need before you sketch an interface.",
                "title_ur": "صارف کے تجربے کی بنیادیں",
                "content_ur": "انٹرفیس بنانے سے پہلے صارف کی ضروریات سمجھیں۔",
            },
            {
                "title_en": "Color and typography",
                "content_en": "Build a balanced color palette and choose readable type.",
                "title_ur": "رنگ اور ٹائپوگرافی",
                "content_ur": "متوازن رنگوں کا انتخاب کریں اور پڑھنے میں آسان فونٹس چنیں۔",
            },
            {
                "title_en": "Responsive design",
                "content_en": "Arrange content so it works beautifully on phones and computers.",
                "title_ur": "ریسپانسیو ڈیزائن",
                "content_ur": "مواد کو اس طرح ترتیب دیں کہ وہ موبائل اور کمپیوٹر دونوں پر اچھا لگے۔",
            },
        ],
    },
    "javascript-interactive-web": {
        "course": {
            "title_en": "JavaScript for Interactive Web",
            "title_ur": "انٹرایکٹو ویب کے لیے جاوا اسکرپٹ",
            "subtitle_en": "Bring motion and interaction to your pages",
            "subtitle_ur": "اپنے ویب صفحات میں حرکت اور تعامل شامل کریں",
            "description_en": "Learn JavaScript fundamentals, work with page elements, and connect to APIs to build interactive web experiences.",
            "description_ur": "جاوا اسکرپٹ کی بنیادیں، صفحے کے عناصر اور APIs کے ساتھ کام کر کے انٹرایکٹو ویب تجربات بنائیں۔",
            "category_en": "Programming",
            "category_ur": "پروگرامنگ",
            "instructor_en": "Omar Al-Qahtani",
            "instructor_ur": "عمر القحطانی",
        },
        "lessons": [
            {
                "title_en": "Variables and functions",
                "content_en": "Write JavaScript instructions that are organized and reusable.",
                "title_ur": "متغیرات اور فنکشنز",
                "content_ur": "منظم اور دوبارہ استعمال ہونے والی جاوا اسکرپٹ ہدایات لکھیں۔",
            },
            {
                "title_en": "Working with the page",
                "content_en": "Select HTML elements and update their content safely.",
                "title_ur": "صفحے کے ساتھ کام کرنا",
                "content_ur": "HTML عناصر منتخب کریں اور ان کا مواد محفوظ طریقے سے تبدیل کریں۔",
            },
            {
                "title_en": "Connecting to an API",
                "content_en": "Fetch JSON data and render it in your interface.",
                "title_ur": "API سے رابطہ",
                "content_ur": "JSON ڈیٹا حاصل کریں اور اسے اپنے انٹرفیس میں دکھائیں۔",
            },
        ],
    },
    "data-analysis-with-python": {
        "course": {
            "title_en": "Data Analysis with Python",
            "title_ur": "پائتھن کے ساتھ ڈیٹا کا تجزیہ",
            "subtitle_en": "Discover the stories hidden in your data",
            "subtitle_ur": "اپنے ڈیٹا میں چھپی کہانیاں دریافت کریں",
            "description_en": "An applied introduction to cleaning, reading, and summarizing data so you can make informed decisions.",
            "description_ur": "ڈیٹا صاف کرنے، سمجھنے اور اس کا خلاصہ بنانے کا عملی تعارف تاکہ بہتر فیصلے کیے جا سکیں۔",
            "category_en": "Data",
            "category_ur": "ڈیٹا",
            "instructor_en": "Noura Al-Salem",
            "instructor_ur": "نورہ السالم",
        },
        "lessons": [
            {
                "title_en": "Understanding data",
                "content_en": "Explore data types and the questions your data can answer.",
                "title_ur": "ڈیٹا کو سمجھنا",
                "content_ur": "ڈیٹا کی اقسام اور ان سوالات کو سمجھیں جن کے جواب ڈیٹا دے سکتا ہے۔",
            },
            {
                "title_en": "Cleaning tables",
                "content_en": "Handle missing values and duplicates in a consistent way.",
                "title_ur": "ٹیبلز کی صفائی",
                "content_ur": "غائب قدروں اور دہرے ریکارڈز کو منظم طریقے سے درست کریں۔",
            },
            {
                "title_en": "Presenting findings",
                "content_en": "Summarize your findings visually and explain what they mean.",
                "title_ur": "نتائج پیش کرنا",
                "content_ur": "نتائج کو بصری انداز میں پیش کریں اور ان کا مطلب واضح کریں۔",
            },
        ],
    },
    "digital-marketing-basics": {
        "course": {
            "title_en": "Digital Marketing Essentials",
            "title_ur": "ڈیجیٹل مارکیٹنگ کی بنیادیں",
            "subtitle_en": "Build a clear marketing plan for your project",
            "subtitle_ur": "اپنے منصوبے کے لیے واضح مارکیٹنگ پلان بنائیں",
            "description_en": "Identify your audience, compare digital channels, and learn how to measure campaign performance.",
            "description_ur": "اپنے ہدفی صارفین پہچانیں، ڈیجیٹل ذرائع کا موازنہ کریں اور مہم کی کارکردگی ناپنا سیکھیں۔",
            "category_en": "Business",
            "category_ur": "کاروبار",
            "instructor_en": "Mazen Al-Shammari",
            "instructor_ur": "مازن الشمری",
        },
        "lessons": [
            {
                "title_en": "Defining your audience",
                "content_en": "Build a clear picture of the people you want to reach.",
                "title_ur": "اپنے صارفین کی شناخت",
                "content_ur": "ان لوگوں کو واضح طور پر سمجھیں جن تک آپ پہنچنا چاہتے ہیں۔",
            },
            {
                "title_en": "Choosing your channels",
                "content_en": "Compare digital channels and choose the right ones for your goals.",
                "title_ur": "مارکیٹنگ کے ذرائع کا انتخاب",
                "content_ur": "ڈیجیٹل ذرائع کا موازنہ کریں اور اپنے مقصد کے لیے موزوں ذریعہ چنیں۔",
            },
            {
                "title_en": "Measuring results",
                "content_en": "Track key metrics and improve your plan using what you learn.",
                "title_ur": "نتائج کی پیمائش",
                "content_ur": "اہم پیمانے دیکھیں اور حاصل شدہ معلومات سے اپنا پلان بہتر بنائیں۔",
            },
        ],
    },
    "ai-tools-for-work": {
        "course": {
            "title_en": "AI Tools for Work",
            "title_ur": "کام کے لیے مصنوعی ذہانت کے ٹولز",
            "subtitle_en": "Use modern tools thoughtfully and effectively",
            "subtitle_ur": "جدید ٹولز کو سمجھ داری اور مؤثر طریقے سے استعمال کریں",
            "description_en": "A practical look at using AI tools for research, writing, and organization while checking their output.",
            "description_ur": "تحقیق، تحریر اور کام کی تنظیم کے لیے AI ٹولز کا عملی استعمال اور نتائج کی جانچ۔",
            "category_en": "Artificial Intelligence",
            "category_ur": "مصنوعی ذہانت",
            "instructor_en": "Reem Al-Dosari",
            "instructor_ur": "ریم الدوسری",
        },
        "lessons": [
            {
                "title_en": "How generative tools work",
                "content_en": "Understand what generative tools can and cannot do before relying on them.",
                "title_ur": "جنریٹو ٹولز کیسے کام کرتے ہیں؟",
                "content_ur": "ان پر بھروسا کرنے سے پہلے سمجھیں کہ یہ ٹولز کیا کر سکتے ہیں اور کیا نہیں۔",
            },
            {
                "title_en": "Writing effective prompts",
                "content_en": "Turn your request into clear instructions that you can refine.",
                "title_ur": "مؤثر پرامپٹس لکھنا",
                "content_ur": "اپنی درخواست کو واضح ہدایات میں بدلیں جنہیں مزید بہتر کیا جا سکے۔",
            },
            {
                "title_en": "Review and responsible use",
                "content_en": "Check generated results and protect your information while using AI.",
                "title_ur": "جانچ اور ذمہ دارانہ استعمال",
                "content_ur": "AI استعمال کرتے وقت نتائج کی جانچ کریں اور اپنی معلومات محفوظ رکھیں۔",
            },
        ],
    },
}


class Command(BaseCommand):
    help = "Create or update the sample academy courses and lessons."

    def handle(self, *args, **options):
        lesson_total = 0
        for data in COURSES:
            lesson_data = data["lessons"]
            translations = TRANSLATIONS[data["slug"]]
            defaults = {key: value for key, value in data.items() if key != "lessons"}
            defaults.update(translations["course"])
            course, _ = Course.objects.update_or_create(
                slug=data["slug"], defaults=defaults
            )
            for position, ((title, content, duration), translation) in enumerate(
                zip(lesson_data, translations["lessons"]),
                start=1,
            ):
                Lesson.objects.update_or_create(
                    course=course,
                    position=position,
                    defaults={
                        "title": title,
                        "title_en": translation["title_en"],
                        "title_ur": translation["title_ur"],
                        "content": content,
                        "content_en": translation["content_en"],
                        "content_ur": translation["content_ur"],
                        "duration_minutes": duration,
                    },
                )
                lesson_total += 1
        self.stdout.write(
            self.style.SUCCESS(
                f"Ready: {len(COURSES)} sample courses and {lesson_total} lessons."
            )
        )
