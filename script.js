const items = [...document.querySelectorAll(".gallery-item")];
const toast = document.querySelector("#toast");
const copyButton = document.querySelector("#copyCss");
let toastTimer;

function activateItem(selected) {
  items.forEach(item => {
    const isActive = item === selected;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
}

items.forEach(item => {
  item.addEventListener("mouseenter", () => activateItem(item));
  item.addEventListener("focus", () => activateItem(item));
  item.addEventListener("click", () => activateItem(item));
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1500);
}

copyButton.addEventListener("click", async () => {
  const css = document.querySelector("#cssSnippet").textContent;
  try {
    await navigator.clipboard.writeText(css);
    showToast("CSS copied to clipboard");
  } catch {
    const field = document.createElement("textarea");
    field.value = css;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const success = document.execCommand("copy");
    field.remove();
    showToast(success ? "CSS copied to clipboard" : "Clipboard unavailable");
  }
});
