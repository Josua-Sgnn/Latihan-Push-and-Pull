const tombol = document.getElementById("menuTombol");
const menu = document.getElementById("menu");
tombol.addEventListener("click", () => {
    const buka = menu.classList.toggle("nav--buka");
    tombol.setAttribute("aria-expanded", buka);
});
menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
        menu.classList.remove("nav--buka");
        tombol.setAttribute("aria-expanded", "false");
    }
});

// Header jadi solid setelah halaman di-scroll
const header = document.getElementById("header");
const atur = () => header.classList.toggle("header--solid", window.scrollY > 40 || document.body.classList.contains("halaman"));
window.addEventListener("scroll", atur); atur();

