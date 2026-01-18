function cekKuis() {
    // Menyimpan nilai akhir
    let nilai = 0;

    // Mengambil elemen untuk menampilkan hasil
    let hasil = document.getElementById("hasil");

    // Mengecek setiap soal dari 1 sampai 5
    for (let i = 1; i <= 5; i++) {

        // Mengambil jawaban yang dipilih pada setiap soal
        let jawaban = document.querySelector('input[name="q' + i + '"]:checked');

        // Jika jawaban belum dipilih
        if (jawaban === null) {
            hasil.innerHTML = "Semua soal harus dijawab terlebih dahulu!";
            hasil.style.color = "red";
            return; // Menghentikan proses
        }

        // Menambahkan nilai dari jawaban yang benar
        nilai = nilai + Number(jawaban.value);
    }

    // Menampilkan hasil jika semua soal sudah dijawab
    hasil.innerHTML = "Nilai kamu adalah: " + nilai;
    hasil.style.color = "green";
}

function resetKuis() {
    // Mengosongkan semua jawaban
    document.getElementById("quizForm").reset();

    // Menghapus hasil
    document.getElementById("hasil").innerHTML = "";
}

