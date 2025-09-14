document.addEventListener("DOMContentLoaded", () => {
  console.log("Script jalan!");

  // Ambil elemen
  const modal = document.getElementById("modalPaket");
  const imgElement = document.getElementById("imgPaket");
  const captionText = document.getElementById("caption");
  const btnTanyaPaket = document.getElementById("btnTanyaPaket");
  const closeBtn = document.querySelector(".close");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  // Daftar gambar
  const Images = [
    { src: "images/paket1.jpeg", caption: "Paket 1" },
    { src: "images/paket2.png", caption: "Paket 2" },
    { src: "images/paket3.png", caption: "Paket 3" },
  ];

  let currentIndex = 0;

  // Fungsi untuk tampilkan modal
  function showModal(index) {
    if (!modal || !imgElement || !captionText) return;
    currentIndex = index;
    imgElement.src = Images[currentIndex].src;
    captionText.textContent = Images[currentIndex].caption;
    modal.style.display = "block";
  }

  // Tutup modal
  function closeModal() {
    if (modal) modal.style.display = "none";
  }

  // Navigasi gambar
  function nextImage() {
    currentIndex = (currentIndex + 1) % Images.length;
    showModal(currentIndex);
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + Images.length) % Images.length;
    showModal(currentIndex);
  }

  // Event listeners (cek elemen dulu biar aman)
  if (btnTanyaPaket) {
    btnTanyaPaket.addEventListener("click", () => showModal(0));
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      nextImage();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      prevImage();
    });
  }

  // Klik luar modal → tutup
  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
});
