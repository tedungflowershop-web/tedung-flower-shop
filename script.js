
const NOMOR_WA = "6285963105399";

const ALAMAT_WEBSITE =
    "https://tedungflowershop-web.github.io/tedungflowershop/";
const galeri = document.getElementById("galeri");
const kolomCari = document.getElementById("cariProduk");
const pilihKategori = document.getElementById("pilihKategori");
const hapusCari = document.getElementById("hapusCari");
const formPesanan = document.getElementById("formPesanan");
const requestPesanan = document.getElementById("requestPesanan");

let semuaProduk = [];

// Mengambil data produk
async function muatProduk() {
    try {
        const response = await fetch("products.json");

        if (!response.ok) {
            throw new Error("Gagal mengambil data produk");
        }

        semuaProduk = await response.json();

        buatKategori();
        tampilkanProduk();

    } catch (error) {
        galeri.textContent =
            "Produk gagal dimuat. Periksa file products.json.";
        console.error(error);
    }
}

// Membuat kategori secara otomatis
function buatKategori() {
    const kategori = [
        ...new Set(semuaProduk.map(p => p.category))
    ];

    kategori.forEach(function(jenis) {
        const option = document.createElement("option");

        option.value = jenis;
        option.textContent = jenis;

        pilihKategori.appendChild(option);
    });
}

// Menampilkan produk
function tampilkanProduk() {
    const kataKunci = kolomCari.value.toLowerCase();
    const jenis = pilihKategori.value;

    const hasil = semuaProduk.filter(function(p) {
        const cocokNama =
            p.name.toLowerCase().includes(kataKunci);

        const cocokKategori =
            jenis === "semua" || p.category === jenis;

        return cocokNama && cocokKategori;
    });

    galeri.innerHTML = "";

    if (hasil.length === 0) {
        galeri.textContent = "Produk tidak ditemukan.";
        return;
    }

    hasil.forEach(function(p) {
        const kartu = document.createElement("div");

        kartu.className = "produk-card";

        kartu.innerHTML = `
            <img src="${p.image}" alt="${p.name}">

            <h3>${p.name}</h3>

            <p>
                Rp${p.price.toLocaleString("id-ID")}
            </p>

            <div class="pilihan">
                <label>
                    <input
                        type="checkbox"
                        class="pilih-produk"
                        value="${p.id}"
                    >
                    Pilih
                </label>

                <input
                    type="number"
                    class="jumlah"
                    min="1"
                    value="1"
                    aria-label="Jumlah ${p.name}"
                >
            </div>
        `;

        galeri.appendChild(kartu);
    });
}

// Pencarian
kolomCari.addEventListener("input", tampilkanProduk);

// Filter kategori
pilihKategori.addEventListener("change", tampilkanProduk);

// Hapus pencarian
hapusCari.addEventListener("click", function() {
    kolomCari.value = "";
    tampilkanProduk();
});

// Mengirim pesanan ke WhatsApp
formPesanan.addEventListener("submit", function(event) {
    event.preventDefault();

    const pilihan = document.querySelectorAll(".produk-card");

    let daftarPesanan = [];
    let total = 0;

    pilihan.forEach(function(kartu) {
        const checkbox = kartu.querySelector(".pilih-produk");

        if (checkbox.checked) {
            const produk = semuaProduk.find(
                p => String(p.id) === checkbox.value
            );

            if (!produk) return;

            const jumlah = Math.max(
                1,
                parseInt(kartu.querySelector(".jumlah").value) || 1
            );

            const subtotal = produk.price * jumlah;

            total += subtotal;

            const linkFoto = new URL(
                produk.image,
                ALAMAT_WEBSITE
            ).href;

            daftarPesanan.push(
                `${produk.name}\n` +
                `Jumlah: ${jumlah}\n` +
                `Harga: Rp${produk.price.toLocaleString("id-ID")}\n` +
                `Subtotal: Rp${subtotal.toLocaleString("id-ID")}\n` +
                `Foto produk: ${linkFoto}`
            );
        }
    });

    if (daftarPesanan.length === 0) {
        alert("Silakan pilih minimal satu produk!");
        return;
    }

    const catatan = requestPesanan.value.trim();

    const pesan =
        "Halo Tedung Flower Shop! 🌸\n\n" +
        "Saya ingin memesan:\n\n" +
        daftarPesanan.join("\n\n") +
        "\n\n----------------------\n" +
        `TOTAL: Rp${total.toLocaleString("id-ID")}\n\n` +
        "REQUEST KHUSUS:\n" +
        (catatan || "Tidak ada request khusus") +
        "\n\nTerima kasih!";

    const linkWA =
        "https://wa.me/" + NOMOR_WA +
        "?text=" + encodeURIComponent(pesan);

    window.location.href = linkWA;

    const ALAMAT_WEBSITE =
    "https://tedungflowershop-web.github.io/tedungflowershop/";
    const linkFoto = new URL(
    produk.image,
    ALAMAT_WEBSITE
    ).href;
});

// Jalankan website
muatProduk();
