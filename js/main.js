// 1. تفعيل وحفظ الوضع الليلي والنهاري في جميع الصفحات
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "☀️ الوضع النهاري";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️ الوضع النهاري" : "🌙 الوضع الليلي";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// 2. أداة فحص قوة كلمة المرور (تعمل في صفحة tools.html)
const passwordInput = document.getElementById("password-input");
const togglePassBtn = document.getElementById("toggle-pass");

if (passwordInput && togglePassBtn) {
  togglePassBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePassBtn.textContent = isHidden ? "إخفاء" : "إظهار";
  });

  passwordInput.addEventListener("input", () => {
    const val = passwordInput.value;
    const bar = document.getElementById("strength-bar");
    const text = document.getElementById("strength-text");

    const hasLength = val.length >= 8;
    const hasUpper = /[A-Z]/.test(val);
    const hasNumber = /[0-9]/.test(val);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(val);

    document.getElementById("rule-length").textContent = (hasLength ? "✅" : "❌") + " 8 أحرف على الأقل";
    document.getElementById("rule-upper").textContent = (hasUpper ? "✅" : "❌") + " حرف كبير واحد على الأقل (A-Z)";
    document.getElementById("rule-number").textContent = (hasNumber ? "✅" : "❌") + " رقم واحد على الأقل (0-9)";
    document.getElementById("rule-symbol").textContent = (hasSymbol ? "✅" : "❌") + " رمز خاص واحد على الأقل (!@#$%)";

    const score = [hasLength, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

    if (val.length === 0) {
      bar.style.width = "0%";
      text.textContent = "الحالة: بانتظار الإدخال";
    } else if (score <= 1) {
      bar.style.width = "25%";
      bar.style.backgroundColor = "#ef4444";
      text.textContent = "الحالة: ضعيفة جداً";
    } else if (score === 2) {
      bar.style.width = "50%";
      bar.style.backgroundColor = "#f59e0b";
      text.textContent = "الحالة: متوسطة";
    } else if (score === 3) {
      bar.style.width = "75%";
      bar.style.backgroundColor = "#3b82f6";
      text.textContent = "الحالة: جيدة";
    } else {
      bar.style.width = "100%";
      bar.style.backgroundColor = "#22c55e";
      text.textContent = "الحالة: قوية جداً";
    }
  });
}

// 3. التفاعل مع الاختبار ونموذج التواصل (يعمل في صفحة contact.html)
const quizButtons = document.querySelectorAll(".quiz-btn");
const quizFeedback = document.getElementById("quiz-feedback");

quizButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const isCorrect = btn.getAttribute("data-correct") === "true";
    if (isCorrect) {
      quizFeedback.textContent = "✅ كفوو اجابة صحيحة! لا تضغط أبداً على الروابط المشبوهة.";
      quizFeedback.style.color = "#22c55e";
    } else {
      quizFeedback.textContent = "❌ إجابة خاطئة! هذا فخ تصيد احتيالي شائع.";
      quizFeedback.style.color = "#ef4444";
    }
  });
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userName = document.getElementById("user-name").value.trim();
    formStatus.textContent = `✅ شكراً لك يا ${userName}،  تم استلام استفسارك بنجاح! وسيتم الرد عليك في اقرب وقت.`;
    formStatus.style.color = "#22c55e";
    contactForm.reset();
  });
}
