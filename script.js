
const kolomCari = document.getElementById("cariProduk");
const tombolCari = document.getElementById("tombolCari");
const hapusCari = document.getElementById("hapusCari");
const produk = document.querySelectorAll(".produk");

// Fungsi pencarian
function cariProduk() {

    const kataKunci = kolomCari.value.toLowerCase();

    produk.forEach(function(item) {

        const namaProduk = item.textContent.toLowerCase();

        if (namaProduk.includes(kataKunci)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

}

// Tombol search
tombolCari.addEventListener("click", cariProduk);

// Pencarian langsung saat mengetik
kolomCari.addEventListener("input", cariProduk);

// Tombol hapus X
hapusCari.addEventListener("click", function() {

    kolomCari.value = "";

    cariProduk();

});
