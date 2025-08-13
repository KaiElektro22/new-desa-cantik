// srcoll foto
function scrollDokumentasi(btn, dir) {
  let wrapper = btn.parentElement.querySelector(".overflow-x-auto");
  if (!wrapper) wrapper = btn.parentElement.querySelector(".no-scrollbar");
  if (!wrapper) return;
  wrapper.scrollBy({ left: dir * 120, behavior: "smooth" });
}
function openImageModal(src, caption) {
  var modal = document.getElementById("imageModal");
  var modalImg = document.getElementById("modalImage");
  var modalCaption = document.getElementById("modalCaption");
  modal.classList.remove("hidden");
  modalImg.src = src;
  modalCaption.textContent = caption || "";
}
function closeImageModal() {
  var modal = document.getElementById("imageModal");
  var modalImg = document.getElementById("modalImage");
  modal.classList.add("hidden");
  modalImg.src = "";
}

// Tutup modal jika klik di luar konten modal (area gelap)
function modalBackdropClick(event) {
  if (event.target.id === "imageModal") {
    closeImageModal();
  }
}
