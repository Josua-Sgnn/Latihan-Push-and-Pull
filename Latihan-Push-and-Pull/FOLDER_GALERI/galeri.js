const galeriPop = document.getElementById("galeriPop");
const galeriGambar = document.getElementById("galeriGambar");
const galeriCaption = document.getElementById("galeriCaption");
const galeriTutup = document.getElementById("galeriTutup");

let fotoYangDibuka = null;

// Hanya foto di bagian Galeri yang bisa diklik
document.querySelectorAll("#galeri .galeri .foto img").forEach((foto) => {
  foto.addEventListener("click", () => {
    fotoYangDibuka = foto;

    galeriGambar.src = foto.src;
    galeriGambar.alt = foto.alt;
    galeriCaption.textContent = foto.alt;

    galeriPop.hidden = false;
    document.body.classList.add("galeri-pop-terbuka");
    galeriTutup.focus();
  });
});

function tutupGaleri() {
  galeriPop.hidden = true;
  galeriGambar.src = "";
  document.body.classList.remove("galeri-pop-terbuka");

  if (fotoYangDibuka) {
    fotoYangDibuka.focus();
  }
}

galeriTutup.addEventListener("click", tutupGaleri);

// Tutup kalau pengunjung mengeklik area gelap
galeriPop.addEventListener("click", (event) => {
  if (event.target === galeriPop) {
    tutupGaleri();
  }
});

// Tutup dengan tombol Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !galeriPop.hidden) {
    tutupGaleri();
  }
});