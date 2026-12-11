# مدارك — منصة تعلّم عربية

موقع تعلّم مصغّر مبني على Django وDjango REST Framework. يوفّر كتالوج دورات تفاعليًا، حسابات متعلمين، التسجيل المجاني في الدورات، ودروسًا نصية مع حفظ التقدم. الواجهة مكتوبة بـHTML وCSS وJavaScript وتتواصل مع API من Django. يمكن التبديل بين العربية والإنجليزية والأردية، ويُحفظ اختيار اللغة في المتصفح.

## تشغيل المشروع

من مجلد `api`:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
py manage.py migrate
py manage.py seed_courses
py manage.py runserver
```

افتح `http://127.0.0.1:8000/` للموقع أو `http://127.0.0.1:8000/admin/` لإدارة الدورات. لإنشاء حساب مدير:

```powershell
py manage.py createsuperuser
```

## الوظائف

- تصفّح الدورات والبحث والتصفية حسب المجال.
- واجهة ومحتوى دورات ودروس بالعربية والإنجليزية والأردية؛ أضف الترجمات عند إدارة الدورات الجديدة.
- التسجيل وتسجيل الدخول والخروج باستخدام جلسات Django وCSRF.
- كلمات المرور تُنشأ عبر `set_password` وتُتحقق عبر `authenticate`؛ لا تُخزّن كنص صريح.
- التسجيل في الدورات، مشاهدة محتوى الدروس بعد التسجيل، وتعليم الدرس كمكتمل.
- إدارة الدورات والدروس من لوحة Django Admin.
- تبقى واجهة المهام القديمة متاحة على `/api/tasks/`.

## نقاط API

- `GET /api/courses/?lang=ar|en|ur` — قائمة الدورات؛ يدعم `q` للبحث و`category` للتصفية.
- `GET /api/courses/<slug>/` — تفاصيل دورة ومخطط الدروس.
- `POST /api/courses/<slug>/enroll/` — التسجيل (يتطلب جلسة دخول وCSRF).
- `GET /api/courses/mine/` — دورات المستخدم الحالي.
- `GET /api/courses/<slug>/lessons/<id>/` — محتوى درس للمسجل في الدورة.
- `POST /api/courses/<slug>/lessons/<id>/` — حفظ إكمال الدرس.
- `POST /api/auth/register/`, `POST /api/auth/login/`, `POST /api/auth/logout/`.
- `GET /api/auth/me/`, `GET /api/categories/`.

طلبات التغيير من المتصفح تستخدم جلسات Django وCSRF، وتُرسل بصيغة JSON. يدعم وسيط `lang` القيم `ar` و`en` و`ur`، وأي قيمة أخرى تعود إلى العربية. بيانات الدورات التجريبية القابلة لإعادة الإنشاء عبر `py manage.py seed_courses` تتضمن الترجمات الثلاث.

## حدود النسخة الحالية

هذه نسخة تعليمية قابلة للتشغيل محليًا: التسجيل في الدورات مجاني، والدروس محتوى نصي. لا تتضمن دفعًا إلكترونيًا أو بث فيديو أو نشرًا إنتاجيًا. قبل النشر، اضبط `DJANGO_SECRET_KEY` و`DJANGO_DEBUG=false` و`DJANGO_ALLOWED_HOSTS`، واستخدم HTTPS وقاعدة بيانات إنتاجية.

## المشروع الثاني

المشروع القديم في `api/second app/newproject` بقي مستقلًا ومحفوظًا، ولم يُدمج في منصة مدارك أو تتغير قاعدة بياناته. ملفات هذا المشروع القديم لم تُصلح أو تُستخدم ضمن الموقع الجديد.
