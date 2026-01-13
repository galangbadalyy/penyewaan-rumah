/**
 * Navbar Component
 * Mengelola scroll effect navbar dan scroll spy
 */

const navbar = document.getElementById("navbar");
const logo = document.getElementById("navbar-logo");
const navLinks = document.querySelectorAll(".nav-link");
const offset = 120;

// Variabel untuk menyimpan path logo asli secara otomatis
let originalLogoSrc = ""; 

/**
 * Helper: mengatur link aktif pada navbar
 * @param {string} id - ID section yang aktif
 */
function setActiveLink(id) {
    navLinks.forEach(link => {
        link.classList.remove(
            "underline",
            "underline-offset-8",
            "font-semibold"
        );
        if (link.getAttribute("href") === `#${id}`) {
            link.classList.add(
                "underline",
                "underline-offset-8",
                "font-semibold"
            );
        }
    });
}

/**
 * Menangani scroll navbar dan scroll spy
 */
function handleNavbar() {
    const scrolled = window.scrollY > 10;

    // Navbar style
    navbar.classList.toggle("bg-white", scrolled);
    navbar.classList.toggle("border-b", scrolled);
    navbar.classList.toggle("border-slate-200", scrolled);
    navbar.classList.toggle("shadow-sm", scrolled);

    // --- LOGIC LOGO BARU ---
    if (logo) {
        // Ambil path logo scroll dari HTML (data-scroll-src)
        const scrollLogoSrc = logo.getAttribute("data-scroll-src");

        if (scrolled && scrollLogoSrc) {
            // Jika discroll dan ada data-scroll-src, pakai itu
            logo.src = scrollLogoSrc;
        } else {
            // Jika tidak, kembalikan ke logo asli yang disimpan saat init
            logo.src = originalLogoSrc;
        }
    }

    // Warna text nav
    navLinks.forEach(link => {
        // Cek apakah ini tombol (nav-button) atau link biasa
        // Agar tombol login/register warnanya tidak ikut berubah jadi biru polos
        if (link.classList.contains("nav-button")) return; 

        if (scrolled) {
            link.classList.remove("text-white", "hover:text-white/80");
            link.classList.add("text-blue-600", "hover:text-blue-700");
        } else {
            link.classList.remove("text-blue-600", "hover:text-blue-700");
            link.classList.add("text-white", "hover:text-white/80");
        }
    });

    // Scroll spy logic
    // 1. Beranda (paling atas)
    if (window.scrollY < 50) {
        setActiveLink("home");
        return;
    }

    // 2. Kontak (paling bawah)
    if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 10
    ) {
        setActiveLink("kontak");
        return;
    }

    // 3. Section lain
    document.querySelectorAll("[id]").forEach(section => {
        const top = section.offsetTop - offset;
        const height = section.offsetHeight;
        if (
            window.scrollY >= top &&
            window.scrollY < top + height
        ) {
            setActiveLink(section.id);
        }
    });
}

/**
 * Menginisialisasi navbar component
 */
export function initNavbar() {
    // 1. SIMPAN PATH ASLI SEBELUM SCROLL
    // Ini penting agar ./ atau ../ tersimpan dengan benar sesuai halaman masing-masing
    if (logo) {
        originalLogoSrc = logo.getAttribute("src");
    }

    // Click nav (instant active)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            const href = link.getAttribute("href");
            // Cek jika href adalah anchor link (#) baru jalankan logic active
            if(href.startsWith("#")) {
                const id = href.replace("#", "");
                setActiveLink(id);
            }
        });
    });

    window.addEventListener("scroll", handleNavbar);
    // Jalankan sekali saat load agar status tersinkronisasi (misal user refresh saat di tengah halaman)
    handleNavbar(); 
}