/**
 * Testimonial/Slider Component
 * Mengelola slider testimonial dengan navigasi prev/next
 */

let testimonialTrack;
let nextBtn;
let prevBtn;
let index = 0;
let total = 0;

/**
 * Memperbarui posisi slide testimonial berdasarkan indeks saat ini
 * Menggunakan CSS transform translateX untuk animasi smooth
 */
function updateSlide() {
    if (testimonialTrack) {
        testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    }
}

/**
 * Menampilkan slide berikutnya
 * Menggunakan modulo untuk loop otomatis ke slide pertama
 */
function nextSlide() {
    index = (index + 1) % total;
    updateSlide();
}

/**
 * Menampilkan slide sebelumnya
 * Menggunakan modulo dengan penambahan total untuk mencegah nilai negatif
 */
function prevSlide() {
    index = (index - 1 + total) % total;
    updateSlide();
}

/**
 * Auto-play testimonial slider setiap 5 detik
 */
function autoPlaySlide() {
    setInterval(() => {
        nextSlide();
    }, 5000);
}

/**
 * Menginisialisasi testimonial slider component
 * Mencari elemen HTML dan menambahkan event listener
 */
export function initTestimonial() {
    testimonialTrack = document.getElementById("testimonialTrack");
    nextBtn = document.getElementById("nextBtn");
    prevBtn = document.getElementById("prevBtn");

    // Cek apakah semua elemen ditemukan
    if (!testimonialTrack || !nextBtn || !prevBtn) {
        console.warn("Testimonial elements not found");
        return;
    }

    // Hitung total slide dari jumlah child elements
    total = testimonialTrack.children.length;

    // Tambah event listener untuk tombol navigasi
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    // Auto-play slider (opsional, uncomment jika ingin)
    // autoPlaySlide();
}