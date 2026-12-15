(() => {
  const dialog = document.getElementById("review-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const title = document.getElementById("review-dialog-title");
  const body = document.getElementById("review-dialog-body");
  const source = document.getElementById("review-dialog-attribution");
  const closeButton = dialog.querySelector('button[type="submit"]');
  let opener = null;

  document.querySelectorAll(".review-dialog-trigger").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      if (dialog.open) return;
      opener = button;
      title.textContent = button.dataset.reviewTitle;
      body.textContent = button.dataset.reviewBody;
      source.textContent = button.dataset.reviewSource;
      dialog.showModal();
      dialog.scrollTop = 0;
      closeButton.focus({ preventScroll: true });
    });
  });

  dialog.addEventListener("close", () => {
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  });
})();
