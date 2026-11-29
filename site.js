"use strict";

document.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy]");
  if (!button) return;

  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = button.dataset.copyDone || "Copied ✓";
  } catch {
    button.textContent = button.dataset.copyFailed || "Copy failed";
  }
});
