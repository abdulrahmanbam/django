const state = {
  user: null,
  category: "الكل",
  query: "",
  courses: [],
  activeCourse: null,
  activeLesson: null,
  view: "catalog",
  pendingEnrollment: null,
  toastTimer: null,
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

const categoryIcons = {
  البرمجة: "</>",
  التصميم: "✳",
  البيانات: "▥",
  الأعمال: "↗",
  "الذكاء الاصطناعي": "✦",
};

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

  const response = await fetch(url, request);
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await response.json() : null;
  if (!response.ok) {
    const message = data && (data.error || data.detail);
    throw new Error(message || `تعذر إكمال الطلب (${response.status}).`);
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
  elements.authTitle.textContent = registering ? "ابدأ رحلتك معنا" : "أهلًا بعودتك";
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
  ["الكل", ...categories].forEach((category) => {
    const button = node("button", "category-chip", category);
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
  const symbol = node("span", "art-symbol", categoryIcons[course.category] || "✦");
  art.append(symbol);
  if (course.featured) art.append(node("span", "featured-tag", "اختيار مدارك"));

  const body = node("div", "course-card-body");
  const meta = node("div", "course-meta");
  meta.append(node("span", "meta-category", course.category));
  meta.append(node("span", "meta-dot"));
  meta.append(node("span", "", course.level === "beginner" ? "مناسب للمبتدئين" : course.level === "advanced" ? "متقدم" : "متوسط"));

  const title = node("h3", "", course.title);
  const subtitle = node("p", "course-subtitle", course.subtitle);
  const footer = node("div", "course-card-footer");
  const instructor = node("div", "instructor");
  const avatar = node("span", "instructor-avatar", course.instructor.slice(0, 1));
  instructor.append(avatar, node("span", "", course.instructor));

  const action = node("button", "card-action", course.enrolled ? "واصل التعلّم ←" : "تفاصيل الدورة ←");
  action.type = "button";
  action.addEventListener("click", () => openCourse(course.slug));
  footer.append(instructor, action);
  body.append(meta, title, subtitle, footer);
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
    elements.courseCount.textContent = String(courses.length).padStart(2, "0");
    elements.catalogTitle.replaceChildren(
      document.createTextNode("تعلّم شيء "),
      node("span", "", "جديد اليوم"),
    );
  } else {
    elements.catalogTitle.textContent = "مسارك في مدارك";
  }
}

async function loadCourses() {
  elements.catalogStatus.textContent = "نجهّز لك الدورات...";
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.view === "catalog" && state.category !== "الكل") {
    params.set("category", state.category);
  }
  const endpoint = state.view === "mine" ? "/api/courses/mine/" : "/api/courses/";
  const suffix = params.toString() ? `?${params.toString()}` : "";
  try {
    const courses = await api(`${endpoint}${suffix}`);
    renderCourses(courses);
    elements.catalogStatus.textContent = state.view === "mine"
      ? `${courses.length} دورة في مكتبتك`
      : `${courses.length} دورات جاهزة لتبدأ`;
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
    elements.dialogCover.replaceChildren(node("span", "art-symbol", categoryIcons[course.category] || "✦"));
    elements.dialogMeta.replaceChildren(
      node("span", "meta-category", course.category),
      node("span", "meta-dot"),
      node("span", "", course.duration_hours + " ساعات"),
      node("span", "meta-dot"),
      node("span", "", course.level === "beginner" ? "مبتدئ" : course.level === "advanced" ? "متقدم" : "متوسط"),
    );
    elements.dialogTitle.textContent = course.title;
    elements.dialogSubtitle.textContent = course.subtitle;
    elements.dialogDescription.textContent = course.description;
    elements.dialogInstructor.textContent = course.instructor;
    elements.instructorAvatar.textContent = course.instructor.slice(0, 1);
    elements.dialogLessonCount.textContent = `${course.lesson_count} دروس · ${course.students_count} متعلم`;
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
    const number = node("span", "lesson-number", String(lesson.position).padStart(2, "0"));
    const details = node("span", "lesson-row-main");
    details.append(
      node("span", "lesson-row-title", lesson.title),
      node("span", "lesson-row-time", `${lesson.duration_minutes} دقيقة${lesson.completed ? " · مكتمل ✓" : ""}`),
    );
    const button = node("button", "lesson-open", lesson.completed ? "مراجعة" : "افتح");
    button.type = "button";
    button.disabled = !course.enrolled;
    button.addEventListener("click", () => openLesson(course, lesson));
    row.append(number, details, button);
    elements.dialogLessons.append(row);
  });
}

function updateEnrollButton(course) {
  elements.enrollButton.textContent = course.enrolled ? "ابدأ التعلّم ←" : "سجّل مجانًا في الدورة ←";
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
    showToast("أُضيفت الدورة إلى مكتبتك. بالتوفيق!");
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
    elements.completeLessonButton.textContent = data.completed ? "أنهيت هذا الدرس ✓" : "أنهيت هذا الدرس ✓";
    elements.lessonDialog.showModal();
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
    elements.lessonMessage.textContent = "أحسنت! تم حفظ تقدمك.";
    await loadCourses();
    showToast("تم تحديث تقدمك في الدورة.");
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
    showToast(`مرحبًا ${state.user.username}، نورت مدارك!`);
    await loadCourses();
    if (state.pendingEnrollment) {
      const slug = state.pendingEnrollment;
      state.pendingEnrollment = null;
      await openCourse(slug);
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
  state.category = "الكل";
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

async function bootstrap() {
  try {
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
document.querySelector("#my-courses-button").addEventListener("click", showMyCourses);
document.querySelector("#logout-button").addEventListener("click", async () => {
  try {
    await api("/api/auth/logout/", { method: "POST" });
    state.user = null;
    state.view = "catalog";
    updateHeader();
    await showCatalog();
    showToast("تم تسجيل الخروج.");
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
