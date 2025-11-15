const body = document.body;
const toggleBtn = document.querySelector(".theme-toggle");
const THEME_KEY = "ficha-personal-theme";

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark");
    toggleBtn.textContent = "Modo claro";
  } else {
    body.classList.remove("dark");
    toggleBtn.textContent = "Modo oscuro";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const storedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(storedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const newTheme = body.classList.contains("dark") ? "light" : "dark";
      localStorage.setItem(THEME_KEY, newTheme);
      applyTheme(newTheme);
    });
  }

  const form = document.getElementById("contact-form");
  if (form) {
    const statusEl = document.createElement("p");
    statusEl.className = "form-status";
    statusEl.setAttribute("aria-live", "polite");
    form.append(statusEl);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      let isValid = true;

      const fields = [
        { name: "nombre", validator: (v) => v.trim().length >= 3 },
        { name: "email", validator: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) },
        { name: "mensaje", validator: (v) => v.trim().length >= 5 },
      ];

      fields.forEach(({ name, validator }) => {
        const value = data.get(name) || "";
        const errorEl = form.querySelector(`[data-error='${name}']`);
        if (!validator(value)) {
          isValid = false;
        }
        if (errorEl) errorEl.textContent = "";
      });

      if (isValid) {
        form.reset();
        statusEl.textContent = "Enviado correctamente";
        statusEl.classList.remove("error");
        statusEl.classList.add("success");
      } else {
        statusEl.textContent = "Error: completa todos los campos";
        statusEl.classList.remove("success");
        statusEl.classList.add("error");
      }
    });

    form.addEventListener("reset", () => {
      form.querySelectorAll(".error").forEach((span) => (span.textContent = ""));
      statusEl.textContent = "";
      statusEl.classList.remove("success", "error");
    });
  }
});



