document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("case-study-modal");
  const openButton = document.getElementById("open-case-study");
  const closeButton = document.getElementById("close-case-study");
  const overlay = document.getElementById("modal-overlay");

  if (!modal || !openButton || !closeButton || !overlay) {
    return;
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openButton.focus();
  }

  openButton.addEventListener("click", openModal);
  closeButton.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
});
