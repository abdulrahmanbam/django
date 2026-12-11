const state = {
  user: null,
  language: "ar",
  category: null,
  query: "",
  courses: [],
  activeCourse: null,
  activeLesson: null,
  view: "catalog",
  pendingEnrollment: null,
  toastTimer: null,
};

const translations = {
  ar: {
    brand: "مدارك",
    brandMark: "م",
    pageTitle: "مدارك — تعلّم يفتح لك آفاقًا",
    pageDescription: "تعلّم مهارات جديدة مع مسارات تعليمية عملية باللغة العربية.",
    announcement: "طريقك لمهارة جديدة يبدأ من هنا",
    homeLabel: "مدارك، الصفحة الرئيسية",
    languageLabel: "تغيير لغة الموقع",
    searchButtonLabel: "البحث عن دورة",
    navExplore: "اكتشف الدورات",
    myCourses: "دوراتي",
    login: "تسجيل الدخول",
    register: "ابدأ التعلّم",
    logout: "خروج",
    heroEyebrow: "تعلّم على طريقتك",
    heroTitleFirst: "مهارة اليوم،",
    heroTitleSecond: "فرصتك بكرة.",
    heroDescription: "دورات عملية وخبرات حقيقية تساعدك تكبر، خطوة بخطوة، وبالأسلوب اللي يناسبك.",
    browseCourses: "اكتشف الدورات",
    learnerNote: "تعلّم، طبّق، وتقدّم",
    heroProof: "محتوى عملي، من أول درس",
    heroArtLabel: "مسارات تعلّم متنوعة",
    heroNoteTop: "تعلّم مهارة",
    heroNoteTopSmall: "بخطوات واضحة",
    heroNoteBottom: "اصنع فرصتك",
    heroNoteBottomSmall: "كل درس يقرّبك",
    valueLabel: "مميزات مدارك",
    valuePractical: "تعلّم عملي",
    valuePracticalSmall: "معرفة تطبّقها فورًا",
    valueFlexible: "على وقتك",
    valueFlexibleSmall: "تقدّم بالسرعة المناسبة لك",
    valueFuture: "خطوتك القادمة",
    valueFutureSmall: "مسارات تبني مستقبلك",
    valueCourses: "دورات متنوعة",
    valueCoursesSmall: "في مجالات تهمّك",
    catalogEyebrow: "مكتبة مدارك",
    catalogTitleFirst: "تعلّم شيئًا",
    catalogTitleSecond: "جديدًا اليوم",
    myCoursesTitle: "مسارك في مدارك",
    catalogDescription: "اختر المجال الذي يحمّسك، وابدأ بأول خطوة.",
    searchPlaceholder: "ما المهارة التي تريد تعلّمها؟",
    searchLabel: "ابحث عن دورة",
    searchShortcut: "Ctrl K",
    close: "إغلاق",
    categoryLabel: "تصفية حسب المجال",
    allCategories: "الكل",
    loading: "نجهّز لك الدورات...",
    catalogCount: "{count} دورات جاهزة لتبدأ",
    myCoursesCount: "{count} دورات في مكتبتك",
    emptyTitle: "ما لقينا دورات بهذا البحث",
    emptyDescription: "جرّب كلمة ثانية أو اختر مجالًا مختلفًا.",
    bannerKicker: "كل بداية تستاهل",
    bannerTitle: "عندك هدف؟ خلّنا نقرّبك منه.",
    bannerDescription: "ابدأ بدورة، وتقدّم درسًا بعد درس.",
    footerTagline: "مساحة تعلّم عربية، تكبر فيها مهارة وراء مهارة.",
    footerMade: "صُنع للتعلّم، بكل حب",
    authKicker: "مساحتك للتعلّم والنمو",
    loginTitle: "أهلًا بعودتك",
    registerTitle: "ابدأ رحلتك معنا",
    newAccount: "حساب جديد",
    username: "اسم المستخدم",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    loginSubmit: "دخول إلى حسابي",
    registerSubmit: "أنشئ حسابك",
    privacyNote: "كلمة مرورك تُحفظ بأمان باستخدام نظام Django.",
    instructorPrefix: "يقدّمها",
    curriculum: "محتوى الدورة",
    lessonKicker: "مسارك التعليمي",
    completeLesson: "أنهيت هذا الدرس",
    completedLesson: "الدرس مكتمل",
    featured: "اختيار مدارك",
    beginner: "مناسب للمبتدئين",
    intermediate: "متوسط",
    advanced: "متقدم",
    hours: "ساعات",
    minutes: "دقيقة",
    lessons: "دروس",
    learners: "متعلم",
    completed: "مكتمل",
    of: "من",
    reviewLesson: "مراجعة",
    openLesson: "افتح",
    continueLearning: "واصل التعلّم",
    courseDetails: "تفاصيل الدورة",
    enrollFree: "سجّل مجانًا في الدورة",
    startLearning: "ابدأ التعلّم",
    enrollmentSuccess: "أُضيفت الدورة إلى مكتبتك. بالتوفيق!",
    lessonSuccess: "أحسنت! تم حفظ تقدمك.",
    progressUpdated: "تم تحديث تقدمك في الدورة.",
    logoutSuccess: "تم تسجيل الخروج.",
    welcome: "مرحبًا {name}، نورت مدارك!",
    errors: {
      invalid_json: "أرسل بيانات صحيحة.",
      required_fields: "يرجى تعبئة الحقول المطلوبة.",
      blank_fields: "لا يمكن ترك أي حقل فارغًا.",
      username_exists: "اسم المستخدم مستخدم بالفعل.",
      email_exists: "هذا البريد مسجل بالفعل.",
      invalid_registration: "تحقق من البيانات وكلمة المرور ثم حاول مرة أخرى.",
      invalid_credentials: "اسم المستخدم أو كلمة المرور غير صحيحة.",
      login_required: "سجّل الدخول أولًا.",
      enrollment_required: "سجّل في الدورة أولًا للوصول إلى هذا الدرس.",
      forbidden: "ليس لديك صلاحية لهذا الإجراء.",
      requestFailed: "تعذر إكمال الطلب. حاول مرة أخرى.",
    },
  },
  en: {
    brand: "Madarik",
    brandMark: "M",
    pageTitle: "Madarik — Learn beyond limits",
    pageDescription: "Build useful skills with practical learning paths and courses.",
    announcement: "Your next skill starts right here",
    homeLabel: "Madarik home",
    languageLabel: "Change site language",
    searchButtonLabel: "Search courses",
    navExplore: "Explore courses",
    myCourses: "My learning",
    login: "Log in",
    register: "Get started",
    logout: "Log out",
    heroEyebrow: "Learn your way",
    heroTitleFirst: "A skill today,",
    heroTitleSecond: "new possibilities tomorrow.",
    heroDescription: "Practical courses and real-world skills to help you grow, one step at a time.",
    browseCourses: "Explore courses",
    learnerNote: "Learn it. Use it. Grow.",
    heroProof: "Practical from the very first lesson",
    heroArtLabel: "Learning paths for every ambition",
    heroNoteTop: "Learn a skill",
    heroNoteTopSmall: "One clear step at a time",
    heroNoteBottom: "Create your next opportunity",
    heroNoteBottomSmall: "Every lesson moves you forward",
    valueLabel: "Why Madarik",
    valuePractical: "Learn by doing",
    valuePracticalSmall: "Skills you can put to work",
    valueFlexible: "On your schedule",
    valueFlexibleSmall: "Learn at your own pace",
    valueFuture: "Your next step",
    valueFutureSmall: "Paths built for your future",
    valueCourses: "Courses to explore",
    valueCoursesSmall: "Across the skills that matter",
    catalogEyebrow: "The Madarik library",
    catalogTitleFirst: "Learn something",
    catalogTitleSecond: "new today",
    myCoursesTitle: "Your learning journey",
    catalogDescription: "Pick a topic that inspires you and take the first step.",
    searchPlaceholder: "What would you like to learn?",
    searchLabel: "Search courses",
    searchShortcut: "Ctrl K",
    close: "Close",
    categoryLabel: "Filter by topic",
    allCategories: "All",
    loading: "Finding the right courses for you...",
    catalogCount: "{count} courses ready to explore",
    myCoursesCount: "{count} courses in your library",
    emptyTitle: "No courses found",
    emptyDescription: "Try another search or choose a different topic.",
    bannerKicker: "Every beginning matters",
    bannerTitle: "Have a goal? Let’s get you closer.",
    bannerDescription: "Start a course and make progress, one lesson at a time.",
    footerTagline: "A learning space to grow one skill at a time.",
    footerMade: "Made for curious minds, with care",
    authKicker: "Your space to learn and grow",
    loginTitle: "Welcome back",
    registerTitle: "Start your learning journey",
    newAccount: "Create account",
    username: "Username",
    email: "Email address",
    password: "Password",
    loginSubmit: "Log in to your account",
    registerSubmit: "Create your account",
    privacyNote: "Your password is securely hashed by Django.",
    instructorPrefix: "Taught by",
    curriculum: "Course curriculum",
    lessonKicker: "Your learning path",
    completeLesson: "Mark lesson complete",
    completedLesson: "Lesson completed",
    featured: "Madarik pick",
    beginner: "Beginner friendly",
    intermediate: "Intermediate",
    advanced: "Advanced",
    hours: "hours",
    minutes: "min",
    lessons: "lessons",
    learners: "learners",
    completed: "completed",
    of: "of",
    reviewLesson: "Review",
    openLesson: "Open",
    continueLearning: "Continue learning",
    courseDetails: "Course details",
    enrollFree: "Enroll for free",
    startLearning: "Start learning",
    enrollmentSuccess: "Course added to your library. Enjoy learning!",
    lessonSuccess: "Great work! Your progress has been saved.",
    progressUpdated: "Your course progress has been updated.",
    logoutSuccess: "You have been logged out.",
    welcome: "Welcome, {name}!",
    errors: {
      invalid_json: "Please send valid information.",
      required_fields: "Please fill in the required fields.",
      blank_fields: "No field can be left blank.",
      username_exists: "That username is already taken.",
      email_exists: "That email is already registered.",
      invalid_registration: "Check your details and password, then try again.",
      invalid_credentials: "The username or password is incorrect.",
      login_required: "Please log in first.",
      enrollment_required: "Enroll in this course to access the lesson.",
      forbidden: "You are not allowed to do that.",
      requestFailed: "The request could not be completed. Please try again.",
    },
  },
  ur: {
    brand: "مدارک",
    brandMark: "م",
    pageTitle: "مدارک — سیکھیں اور آگے بڑھیں",
    pageDescription: "عملی کورسز کے ذریعے نئی اور کارآمد مہارتیں سیکھیں۔",
    announcement: "آپ کی اگلی مہارت کا آغاز یہیں سے",
    homeLabel: "مدارک کا مرکزی صفحہ",
    languageLabel: "ویب سائٹ کی زبان تبدیل کریں",
    searchButtonLabel: "کورس تلاش کریں",
    navExplore: "کورسز دیکھیں",
    myCourses: "میری تعلیم",
    login: "لاگ اِن",
    register: "سیکھنا شروع کریں",
    logout: "لاگ آؤٹ",
    heroEyebrow: "اپنے انداز میں سیکھیں",
    heroTitleFirst: "آج ایک مہارت،",
    heroTitleSecond: "کل نئے امکانات۔",
    heroDescription: "عملی کورسز اور حقیقی زندگی کی مہارتوں کے ساتھ، قدم بہ قدم آگے بڑھیں۔",
    browseCourses: "کورسز دیکھیں",
    learnerNote: "سیکھیں، آزمائیں، آگے بڑھیں",
    heroProof: "پہلے سبق سے عملی سیکھنا",
    heroArtLabel: "ہر مقصد کے لیے سیکھنے کے راستے",
    heroNoteTop: "نئی مہارت سیکھیں",
    heroNoteTopSmall: "واضح قدموں کے ساتھ",
    heroNoteBottom: "اپنا موقع خود بنائیں",
    heroNoteBottomSmall: "ہر سبق آپ کو آگے بڑھاتا ہے",
    valueLabel: "مدارک کیوں؟",
    valuePractical: "عملی سیکھنا",
    valuePracticalSmall: "ایسی مہارتیں جو کام آئیں",
    valueFlexible: "اپنی سہولت سے",
    valueFlexibleSmall: "اپنی رفتار سے سیکھیں",
    valueFuture: "اگلا قدم",
    valueFutureSmall: "آپ کے مستقبل کے لیے راستے",
    valueCourses: "متنوع کورسز",
    valueCoursesSmall: "اہم مہارتوں کے مختلف شعبے",
    catalogEyebrow: "مدارک کی لائبریری",
    catalogTitleFirst: "آج کچھ",
    catalogTitleSecond: "نیا سیکھیں",
    myCoursesTitle: "آپ کا تعلیمی سفر",
    catalogDescription: "اپنی پسند کا موضوع چنیں اور پہلا قدم اٹھائیں۔",
    searchPlaceholder: "آپ کیا سیکھنا چاہتے ہیں؟",
    searchLabel: "کورسز تلاش کریں",
    searchShortcut: "Ctrl K",
    close: "بند کریں",
    categoryLabel: "موضوع کے لحاظ سے فلٹر",
    allCategories: "سب",
    loading: "آپ کے لیے کورسز تلاش کیے جا رہے ہیں...",
    catalogCount: "سیکھنے کے لیے {count} کورسز",
    myCoursesCount: "آپ کی لائبریری میں {count} کورسز",
    emptyTitle: "اس تلاش میں کوئی کورس نہیں ملا",
    emptyDescription: "کوئی اور لفظ آزمائیں یا دوسرا موضوع منتخب کریں۔",
    bannerKicker: "ہر آغاز اہم ہے",
    bannerTitle: "کوئی مقصد ہے؟ آئیے اس کے قریب چلیں۔",
    bannerDescription: "ایک کورس شروع کریں اور ہر سبق کے ساتھ آگے بڑھیں۔",
    footerTagline: "سیکھنے کی ایسی جگہ جہاں ہر مہارت کے ساتھ ترقی ہو۔",
    footerMade: "سیکھنے والوں کے لیے محبت سے بنایا گیا",
    authKicker: "سیکھنے اور آگے بڑھنے کی آپ کی جگہ",
    loginTitle: "واپس آنے پر خوش آمدید",
    registerTitle: "اپنا تعلیمی سفر شروع کریں",
    newAccount: "نیا اکاؤنٹ",
    username: "صارف نام",
    email: "ای میل",
    password: "پاس ورڈ",
    loginSubmit: "اپنے اکاؤنٹ میں لاگ اِن کریں",
    registerSubmit: "اپنا اکاؤنٹ بنائیں",
    privacyNote: "آپ کا پاس ورڈ Django کے ذریعے محفوظ طریقے سے ہیش کیا جاتا ہے۔",
    instructorPrefix: "استاد",
    curriculum: "کورس کا نصاب",
    lessonKicker: "آپ کا تعلیمی راستہ",
    completeLesson: "سبق مکمل کریں",
    completedLesson: "سبق مکمل ہو گیا",
    featured: "مدارک کی پسند",
    beginner: "ابتدائی افراد کے لیے",
    intermediate: "درمیانی سطح",
    advanced: "اعلیٰ سطح",
    hours: "گھنٹے",
    minutes: "منٹ",
    lessons: "اسباق",
    learners: "سیکھنے والے",
    completed: "مکمل",
    of: "میں سے",
    reviewLesson: "دوبارہ دیکھیں",
    openLesson: "کھولیں",
    continueLearning: "سیکھنا جاری رکھیں",
    courseDetails: "کورس کی تفصیل",
    enrollFree: "مفت داخلہ لیں",
    startLearning: "سیکھنا شروع کریں",
    enrollmentSuccess: "کورس آپ کی لائبریری میں شامل ہو گیا۔ خوش رہیں!",
    lessonSuccess: "بہت خوب! آپ کی پیش رفت محفوظ ہو گئی۔",
    progressUpdated: "کورس میں آپ کی پیش رفت اپ ڈیٹ ہو گئی۔",
    logoutSuccess: "آپ لاگ آؤٹ ہو گئے ہیں۔",
    welcome: "خوش آمدید، {name}!",
    errors: {
      invalid_json: "براہِ کرم درست معلومات بھیجیں۔",
      required_fields: "براہِ کرم تمام ضروری خانے پُر کریں۔",
      blank_fields: "کوئی خانہ خالی نہیں چھوڑا جا سکتا۔",
      username_exists: "یہ صارف نام پہلے سے استعمال ہو رہا ہے۔",
      email_exists: "یہ ای میل پہلے سے رجسٹرڈ ہے۔",
      invalid_registration: "اپنی معلومات اور پاس ورڈ درست کر کے دوبارہ کوشش کریں۔",
      invalid_credentials: "صارف نام یا پاس ورڈ درست نہیں ہے۔",
      login_required: "براہِ کرم پہلے لاگ اِن کریں۔",
      enrollment_required: "سبق دیکھنے کے لیے پہلے کورس میں داخلہ لیں۔",
      forbidden: "آپ کو اس کارروائی کی اجازت نہیں ہے۔",
      requestFailed: "درخواست مکمل نہیں ہو سکی۔ دوبارہ کوشش کریں۔",
    },
  },
};

const elements = {
  catalog: document.querySelector("#discover"),
  catalogTitle: document.querySelector("#catalog-title"),
  courseCount: document.querySelector("#course-count"),
  categoryList: document.querySelector("#category-list"),
  courseGrid: document.querySelector("#course-grid"),
  catalogStatus: document.querySelector("#catalog-status"),
  emptyState: document.querySelector("#empty-state"),
  search: document.querySelector("#course-search"),
  languageToggle: document.querySelector("#language-toggle"),
  languageCurrent: document.querySelector("#language-current"),
  languageMenu: document.querySelector("#language-menu"),
  loginOpen: document.querySelector("#login-open"),
  registerOpen: document.querySelector("#register-open"),
  userMenu: document.querySelector("#user-menu"),
  userName: document.querySelector("#user-name"),
  userAvatar: document.querySelector("#user-avatar"),
  authDialog: document.querySelector("#auth-dialog"),
  authTitle: document.querySelector("#auth-title"),
  authMessage: document.querySelector("#auth-message"),
  loginForm: document.querySelector("#login-form"),
  registerForm: document.querySelector("#register-form"),
  courseDialog: document.querySelector("#course-dialog"),
  dialogCover: document.querySelector("#dialog-cover"),
  dialogMeta: document.querySelector("#dialog-meta"),
  dialogTitle: document.querySelector("#dialog-title"),
  dialogSubtitle: document.querySelector("#dialog-subtitle"),
  dialogDescription: document.querySelector("#dialog-description"),
  dialogInstructor: document.querySelector("#dialog-instructor"),
  instructorAvatar: document.querySelector("#dialog-instructor-avatar"),
  dialogLessonCount: document.querySelector("#dialog-lesson-count"),
  dialogLessons: document.querySelector("#dialog-lessons"),
  enrollButton: document.querySelector("#enroll-button"),
  courseMessage: document.querySelector("#course-message"),
  lessonDialog: document.querySelector("#lesson-dialog"),
  lessonTitle: document.querySelector("#lesson-title"),
  lessonContent: document.querySelector("#lesson-content"),
  completeLessonButton: document.querySelector("#complete-lesson-button"),
  lessonMessage: document.querySelector("#lesson-message"),
  toast: document.querySelector("#toast"),
};

const courseIcons = {
  "python-from-zero": "</>",
  "modern-web-design": "✳",
  "javascript-interactive-web": "</>",
  "data-analysis-with-python": "▥",
  "digital-marketing-basics": "↗",
  "ai-tools-for-work": "✦",
};

function tr(key) {
  return translations[state.language][key] || translations.ar[key] || key;
}

function localizedUrl(url) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}lang=${encodeURIComponent(state.language)}`;
}

function formatNumber(value) {
  return new Intl.NumberFormat(state.language).format(value);
}

function courseIcon(course) {
  return courseIcons[course.slug] || "✦";
}

function courseLevel(level) {
  return tr({ beginner: "beginner", intermediate: "intermediate", advanced: "advanced" }[level] || "beginner");
}

function applyTranslations() {
  const language = state.language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "en" ? "ltr" : "rtl";
  document.title = tr("pageTitle");
  document.querySelector("#page-description").content = tr("pageDescription");
  document.querySelector("#announcement-text").textContent = tr("announcement");
  document.querySelector("#brand-home").setAttribute("aria-label", tr("homeLabel"));
  elements.languageToggle.setAttribute("aria-label", tr("languageLabel"));
  document.querySelector("#search-focus").setAttribute("aria-label", tr("searchButtonLabel"));
  document.querySelector("#main-nav").setAttribute("aria-label", tr("navExplore"));
  document.querySelector("#value-strip").setAttribute("aria-label", tr("valueLabel"));
  document.querySelector("#hero-art").setAttribute("aria-label", tr("heroArtLabel"));
  elements.categoryList.setAttribute("aria-label", tr("categoryLabel"));
  elements.search.placeholder = tr("searchPlaceholder");
  elements.search.setAttribute("aria-label", tr("searchLabel"));
  document.querySelector("#search-shortcut").textContent = tr("searchShortcut");
  elements.loginOpen.setAttribute("aria-label", tr("login"));
  elements.registerOpen.setAttribute("aria-label", tr("register"));
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = tr(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", tr(element.dataset.i18nAria));
  });
  document.querySelectorAll(".brand-name").forEach((element) => {
    element.replaceChildren(
      document.createTextNode(tr("brand")),
      node("span", "brand-period", "."),
    );
  });
  document.querySelectorAll("[data-brand-mark]").forEach((element) => {
    element.textContent = tr("brandMark");
  });
  document.querySelectorAll("[data-direction-arrow]").forEach((element) => {
    element.textContent = language === "en" ? "→" : "←";
  });
  elements.languageCurrent.textContent = { ar: "العربية", en: "English", ur: "اردو" }[language];
  document.querySelector("#language-short").textContent = { ar: "ع", en: "EN", ur: "اردو" }[language];
  elements.authTitle.textContent = tr(elements.registerForm.hidden ? "loginTitle" : "registerTitle");
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-checked", String(button.dataset.language === language));
  });
  elements.catalogTitle.replaceChildren(
    document.createTextNode(`${tr(state.view === "mine" ? "myCoursesTitle" : "catalogTitleFirst")}`),
    ...(state.view === "mine" ? [] : [node("span", "title-accent", tr("catalogTitleSecond"))]),
  );
  updateHeader();
}

function csrfToken() {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith("csrftoken="));
  return cookie ? decodeURIComponent(cookie.slice("csrftoken=".length)) : "";
}

async function api(url, options = {}) {
  const method = options.method || "GET";
  const headers = { Accept: "application/json" };
  const request = {
    method,
    credentials: "same-origin",
    headers,
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    request.body = JSON.stringify(options.body);
  }
  if (method !== "GET") {
    headers["X-CSRFToken"] = csrfToken();
  }

  const response = await fetch(localizedUrl(url), request);
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await response.json() : null;
  if (!response.ok) {
    const localizedError = data && data.error_code && translations[state.language].errors[data.error_code];
    const statusError = response.status === 401
      ? tr("errors.login_required")
      : response.status === 403
        ? tr("errors.forbidden")
        : "";
    throw new Error(
      localizedError
      || statusError
      || (data && (data.error || data.detail))
      || tr("errors.requestFailed"),
    );
  }
  return data;
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 2800);
}

function setAuthMode(mode) {
  const registering = mode === "register";
  elements.loginForm.hidden = registering;
  elements.registerForm.hidden = !registering;
  elements.authTitle.textContent = tr(registering ? "registerTitle" : "loginTitle");
  elements.authMessage.textContent = "";
  document.querySelectorAll("[data-auth-mode]").forEach((tab) => {
    const active = tab.dataset.authMode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function openAuth(mode = "login") {
  setAuthMode(mode);
  elements.authDialog.showModal();
}

function updateHeader() {
  const authenticated = Boolean(state.user);
  elements.loginOpen.hidden = authenticated;
  elements.registerOpen.hidden = authenticated;
  elements.userMenu.hidden = !authenticated;
  if (authenticated) {
    elements.userName.textContent = state.user.username;
    elements.userAvatar.textContent = state.user.username.slice(0, 1).toUpperCase();
  }
}

function renderCategories(categories) {
  elements.categoryList.replaceChildren();
  [null, ...categories].forEach((category) => {
    const button = node("button", "category-chip", category || tr("allCategories"));
    button.type = "button";
    button.classList.toggle("active", state.category === category);
    button.addEventListener("click", () => {
      state.category = category;
      renderCategories(categories);
      loadCourses();
    });
    elements.categoryList.append(button);
  });
}

function makeCourseCard(course) {
  const card = node("article", "course-card");
  const art = node("div", `course-art ${course.accent}`);
  const symbol = node("span", "art-symbol", courseIcon(course));
  art.append(symbol);
  if (course.featured) art.append(node("span", "featured-tag", tr("featured")));

  const body = node("div", "course-card-body");
  const meta = node("div", "course-meta");
  meta.append(node("span", "meta-category", course.category));
  meta.append(node("span", "meta-dot"));
  meta.append(node("span", "", courseLevel(course.level)));

  const title = node("h3", "", course.title);
  const subtitle = node("p", "course-subtitle", course.subtitle);
  if (course.enrolled) {
    const completed = progressCount(course);
    const progress = node("div", "card-progress");
    const progressTrack = node("div", "progress-track");
    const progressBar = node("span", "progress-bar");
    const percentage = course.lesson_count
      ? Math.round((completed / course.lesson_count) * 100)
      : 0;
    progressBar.style.width = `${percentage}%`;
    progressTrack.append(progressBar);
    progress.append(
      progressTrack,
      node(
        "span",
        "progress-label",
        `${formatNumber(completed)} ${tr("of")} ${formatNumber(course.lesson_count)} ${tr("lessons")}`,
      ),
    );
    body.append(meta, title, subtitle, progress);
  } else {
    body.append(meta, title, subtitle);
  }
  const footer = node("div", "course-card-footer");
  const instructor = node("div", "instructor");
  const avatar = node("span", "instructor-avatar", course.instructor.slice(0, 1));
  instructor.append(avatar, node("span", "", course.instructor));

  const action = node(
    "button",
    "card-action",
    `${tr(course.enrolled ? "continueLearning" : "courseDetails")} ${state.language === "en" ? "→" : "←"}`,
  );
  action.type = "button";
  action.addEventListener("click", () => openCourse(course.slug));
  footer.append(instructor, action);
  body.append(footer);
  card.append(art, body);
  return card;
}

function renderCourses(courses) {
  state.courses = courses;
  elements.courseGrid.replaceChildren();
  courses.forEach((course) => elements.courseGrid.append(makeCourseCard(course)));
  elements.emptyState.hidden = courses.length > 0;
  elements.courseGrid.hidden = courses.length === 0;
  if (state.view === "catalog") {
    elements.courseCount.textContent = new Intl.NumberFormat(state.language, {
      minimumIntegerDigits: 2,
    }).format(courses.length);
    elements.catalogTitle.replaceChildren(
      document.createTextNode(`${tr("catalogTitleFirst")} `),
      node("span", "title-accent", tr("catalogTitleSecond")),
    );
  } else {
    elements.catalogTitle.textContent = tr("myCoursesTitle");
  }
}

async function loadCourses() {
  elements.catalogStatus.textContent = tr("loading");
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.view === "catalog" && state.category) {
    params.set("category", state.category);
  }
  const endpoint = state.view === "mine" ? "/api/courses/mine/" : "/api/courses/";
  const suffix = params.toString() ? `?${params.toString()}` : "";
  try {
    const courses = await api(`${endpoint}${suffix}`);
    renderCourses(courses);
    const statusKey = state.view === "mine" ? "myCoursesCount" : "catalogCount";
    elements.catalogStatus.textContent = tr(statusKey).replace("{count}", formatNumber(courses.length));
  } catch (error) {
    elements.catalogStatus.textContent = error.message;
    elements.courseGrid.replaceChildren();
    elements.emptyState.hidden = true;
    elements.courseGrid.hidden = true;
  }
}

function progressCount(course) {
  const lessons = course.lessons || [];
  return lessons.filter((lesson) => lesson.completed).length;
}

async function openCourse(slug) {
  elements.courseMessage.textContent = "";
  try {
    const course = await api(`/api/courses/${encodeURIComponent(slug)}/`);
    state.activeCourse = course;
    elements.dialogCover.className = `course-dialog-cover course-art ${course.accent}`;
    elements.dialogCover.replaceChildren(node("span", "art-symbol", courseIcon(course)));
    elements.dialogMeta.replaceChildren(
      node("span", "meta-category", course.category),
      node("span", "meta-dot"),
      node("span", "", `${formatNumber(course.duration_hours)} ${tr("hours")}`),
      node("span", "meta-dot"),
      node("span", "", courseLevel(course.level)),
    );
    elements.dialogTitle.textContent = course.title;
    elements.dialogSubtitle.textContent = course.subtitle;
    elements.dialogDescription.textContent = course.description;
    elements.dialogInstructor.textContent = course.instructor;
    elements.instructorAvatar.textContent = course.instructor.slice(0, 1);
    elements.dialogLessonCount.textContent = `${formatNumber(course.lesson_count)} ${tr("lessons")} · ${formatNumber(course.students_count)} ${tr("learners")}`;
    renderLessonOutline(course);
    updateEnrollButton(course);
    if (!elements.courseDialog.open) elements.courseDialog.showModal();
  } catch (error) {
    showToast(error.message);
  }
}

function renderLessonOutline(course) {
  elements.dialogLessons.replaceChildren();
  course.lessons.forEach((lesson) => {
    const row = node("li", "lesson-row");
    const number = node("span", "lesson-number", formatNumber(lesson.position).padStart(2, "0"));
    const details = node("span", "lesson-row-main");
    details.append(
      node("span", "lesson-row-title", lesson.title),
      node(
        "span",
        "lesson-row-time",
        `${formatNumber(lesson.duration_minutes)} ${tr("minutes")}${lesson.completed ? ` · ${tr("completed")} ✓` : ""}`,
      ),
    );
    const button = node("button", "lesson-open", lesson.completed ? tr("reviewLesson") : tr("openLesson"));
    button.type = "button";
    button.disabled = !course.enrolled;
    button.addEventListener("click", () => openLesson(course, lesson));
    row.append(number, details, button);
    elements.dialogLessons.append(row);
  });
}

function updateEnrollButton(course) {
  elements.enrollButton.textContent = `${tr(course.enrolled ? "startLearning" : "enrollFree")} ${state.language === "en" ? "→" : "←"}`;
}

async function enrollInCourse() {
  const course = state.activeCourse;
  if (!course) return;
  if (!state.user) {
    state.pendingEnrollment = course.slug;
    openAuth("login");
    return;
  }
  elements.enrollButton.disabled = true;
  elements.courseMessage.textContent = "";
  try {
    await api(`/api/courses/${encodeURIComponent(course.slug)}/enroll/`, { method: "POST" });
    state.activeCourse = await api(`/api/courses/${encodeURIComponent(course.slug)}/`);
    renderLessonOutline(state.activeCourse);
    updateEnrollButton(state.activeCourse);
    await loadCourses();
    showToast(tr("enrollmentSuccess"));
  } catch (error) {
    elements.courseMessage.textContent = error.message;
  } finally {
    elements.enrollButton.disabled = false;
  }
}

async function openLesson(course, lesson) {
  try {
    const data = await api(`/api/courses/${encodeURIComponent(course.slug)}/lessons/${lesson.id}/`);
    state.activeLesson = { course, lesson: data };
    elements.lessonTitle.textContent = data.title;
    elements.lessonContent.textContent = data.content;
    elements.lessonMessage.textContent = "";
    elements.completeLessonButton.disabled = data.completed;
    elements.completeLessonButton.replaceChildren(
      document.createTextNode(tr(data.completed ? "completedLesson" : "completeLesson")),
      document.createTextNode(" ✓"),
    );
    if (!elements.lessonDialog.open) elements.lessonDialog.showModal();
  } catch (error) {
    showToast(error.message);
  }
}

async function completeLesson() {
  if (!state.activeLesson) return;
  elements.completeLessonButton.disabled = true;
  try {
    await api(
      `/api/courses/${encodeURIComponent(state.activeLesson.course.slug)}/lessons/${state.activeLesson.lesson.id}/`,
      { method: "POST" },
    );
    state.activeLesson.lesson.completed = true;
    if (state.activeCourse) {
      const lesson = state.activeCourse.lessons.find((item) => item.id === state.activeLesson.lesson.id);
      if (lesson) lesson.completed = true;
      renderLessonOutline(state.activeCourse);
    }
    elements.lessonMessage.textContent = tr("lessonSuccess");
    await loadCourses();
    showToast(tr("progressUpdated"));
  } catch (error) {
    elements.completeLessonButton.disabled = false;
    elements.lessonMessage.textContent = error.message;
  }
}

async function submitAuth(event, mode) {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  const body = Object.fromEntries(new FormData(form).entries());
  const endpoint = mode === "register" ? "/api/auth/register/" : "/api/auth/login/";
  submitButton.disabled = true;
  elements.authMessage.textContent = "";
  try {
    const result = await api(endpoint, { method: "POST", body });
    state.user = result.user;
    updateHeader();
    elements.authDialog.close();
    form.reset();
    showToast(tr("welcome").replace("{name}", state.user.username));
    await loadCourses();
    if (state.pendingEnrollment) {
      const slug = state.pendingEnrollment;
      state.pendingEnrollment = null;
      try {
        await api(`/api/courses/${encodeURIComponent(slug)}/enroll/`, { method: "POST" });
        await loadCourses();
        await openCourse(slug);
        showToast(tr("enrollmentSuccess"));
      } catch (error) {
        elements.courseMessage.textContent = error.message;
      }
    }
  } catch (error) {
    elements.authMessage.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

async function showMyCourses() {
  if (!state.user) {
    openAuth("login");
    return;
  }
  state.view = "mine";
  state.category = null;
  elements.categoryList.hidden = true;
  elements.search.closest(".search-box").hidden = false;
  await loadCourses();
  elements.catalog.scrollIntoView({ behavior: "smooth" });
}

async function showCatalog() {
  state.view = "catalog";
  elements.categoryList.hidden = false;
  await loadCourses();
}

async function setLanguage(language) {
  if (!Object.prototype.hasOwnProperty.call(translations, language)) return;
  elements.languageMenu.hidden = true;
  elements.languageToggle.setAttribute("aria-expanded", "false");
  if (state.language === language) return;

  const activeCourseSlug = state.activeCourse && state.activeCourse.slug;
  const activeLessonId = state.activeLesson && state.activeLesson.lesson.id;
  state.language = language;
  state.category = null;
  window.localStorage.setItem("madarik-language", language);
  applyTranslations();
  elements.authMessage.textContent = "";
  elements.courseMessage.textContent = "";
  elements.lessonMessage.textContent = "";

  try {
    const categories = await api("/api/categories/");
    renderCategories(categories);
    await loadCourses();
    if (activeCourseSlug) {
      await openCourse(activeCourseSlug);
      if (activeLessonId && state.activeCourse) {
        const lesson = state.activeCourse.lessons.find((item) => item.id === activeLessonId);
        if (lesson) await openLesson(state.activeCourse, lesson);
      }
    }
  } catch (error) {
    showToast(error.message);
  }
}

async function bootstrap() {
  try {
    const savedLanguage = window.localStorage.getItem("madarik-language");
    if (Object.prototype.hasOwnProperty.call(translations, savedLanguage)) {
      state.language = savedLanguage;
    }
    applyTranslations();
    const [identity, categories] = await Promise.all([
      api("/api/auth/me/"),
      api("/api/categories/"),
    ]);
    state.user = identity.authenticated ? identity.user : null;
    updateHeader();
    renderCategories(categories);
    await loadCourses();
  } catch (error) {
    elements.catalogStatus.textContent = error.message;
  }
}

elements.loginOpen.addEventListener("click", () => openAuth("login"));
elements.registerOpen.addEventListener("click", () => openAuth("register"));
elements.languageToggle.addEventListener("click", () => {
  const opening = elements.languageMenu.hidden;
  elements.languageMenu.hidden = !opening;
  elements.languageToggle.setAttribute("aria-expanded", String(opening));
});
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".language-control")) {
    elements.languageMenu.hidden = true;
    elements.languageToggle.setAttribute("aria-expanded", "false");
  }
});
document.querySelector("#my-courses-button").addEventListener("click", showMyCourses);
document.querySelector("#mobile-my-courses-button").addEventListener("click", showMyCourses);
document.querySelector("#logout-button").addEventListener("click", async () => {
  try {
    await api("/api/auth/logout/", { method: "POST" });
    state.user = null;
    state.view = "catalog";
    updateHeader();
    await showCatalog();
    showToast(tr("logoutSuccess"));
  } catch (error) {
    showToast(error.message);
  }
});

document.querySelectorAll("[data-auth-mode]").forEach((tab) => {
  tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
});
elements.loginForm.addEventListener("submit", (event) => submitAuth(event, "login"));
elements.registerForm.addEventListener("submit", (event) => submitAuth(event, "register"));
elements.enrollButton.addEventListener("click", () => {
  if (state.activeCourse && state.activeCourse.enrolled) {
    const nextLesson = state.activeCourse.lessons.find((lesson) => !lesson.completed);
    const firstLesson = nextLesson || state.activeCourse.lessons[0];
    if (firstLesson) openLesson(state.activeCourse, firstLesson);
    return;
  }
  enrollInCourse();
});
elements.completeLessonButton.addEventListener("click", completeLesson);
document.querySelector("#search-focus").addEventListener("click", () => {
  showCatalog();
  elements.search.focus();
  elements.catalog.scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll('[href="#discover"]').forEach((link) => {
  link.addEventListener("click", showCatalog);
});
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.close).close());
});

let searchTimer;
elements.search.addEventListener("input", () => {
  state.query = elements.search.value.trim();
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(loadCourses, 250);
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
    elements.catalog.scrollIntoView({ behavior: "smooth" });
  }
});

bootstrap();
