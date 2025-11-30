const btn = document.getElementById("loadBtn");

btn.addEventListener("click", () => {
  const originalText = btn.textContent;
  btn.textContent = "Loading...";
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
  }, 2000);
});
