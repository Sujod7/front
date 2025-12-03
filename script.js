const form = document.getElementById("form");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("pass");
const confirmInput = document.getElementById("confirm");


nameInput.addEventListener("blur", () => 
  {
  if (!nameInput.value.trim()) {
    showError("الرجاء تعبئة الاسم الكامل.");
  } else {
    clearMessages();
  }
});

emailInput.addEventListener("blur", () => {
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim()) {
    showError("الرجاء تعبئة البريد الإلكتروني.");
  } else if (!emailReg.test(emailInput.value.trim())) {
    showError("البريد الإلكتروني غير صحيح.");
  } else {
    clearMessages();
  }
});

passInput.addEventListener("blur", validatePasswords);
confirmInput.addEventListener("blur", validatePasswords);

function validatePasswords() {
  if (!passInput.value || !confirmInput.value) {
    showError("الرجاء تعبئة كلمة المرور وتأكيدها.");
  } else if (passInput.value !== confirmInput.value) {
    showError("كلمتا المرور غير متطابقتين.");
  } else {
    clearMessages();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const pass = passInput.value;
  const confirm = confirmInput.value;

  clearMessages();

  if (!name || !email || !pass || !confirm) {
    showError("الرجاء تعبئة جميع الحقول.");
    return;
  }

  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    showError("البريد الإلكتروني غير صحيح.");
    return;
  }

  if (pass !== confirm) {
    showError("كلمتا المرور غير متطابقتين.");
    return;
  }

  showSuccess("تم إنشاء الحساب بنجاح!");
});

function showError(text) {
  errorMsg.innerText = text;
  errorMsg.classList.add("show");
  successMsg.classList.remove("show");
}

function showSuccess(text) {
  successMsg.innerText = text;
  successMsg.classList.add("show");
  errorMsg.classList.remove("show");
}

function clearMessages() {
  errorMsg.classList.remove("show");
  successMsg.classList.remove("show");
}
