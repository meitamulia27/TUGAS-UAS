📁 project-kuis
├── index.html      ← Tampilan soal dan tombol
├── style.css       ← Style tampilan kuis
├── script.js       ← Logika validasi & nilai
└── README.md       ← Penjelasan project

# 📋 Kuis Online — HTML, CSS & JavaScript

## 📌 Deskripsi Singkat

Proyek ini adalah aplikasi **Kuis Online sederhana** yang dibuat menggunakan:
- **HTML** — untuk struktur tampilan kuis,
- **CSS** — untuk styling (warna, layout, tampilan),
- **JavaScript** — untuk logika validasi dan perhitungan nilai.

Aplikasi ini memiliki **5 soal pilihan ganda**.  
Setiap soal bernilai **20 poin jika benar** dan **0 jika salah**.  
Pengguna harus menjawab semua soal terlebih dahulu agar nilai dapat dihitung dan ditampilkan.

---

## ⚙️ Cara Kerja Aplikasi

1. **HTML** menampilkan soal-soal kuis dan tombol untuk mengirim serta mengulang kuis.
2. **CSS** membuat tampilan kuis lebih menarik dan rapi.
3. **JavaScript** memeriksa apakah semua soal sudah dijawab, menghitung skor, dan menampilkan hasil ke pengguna.

---

## 🧠 Logika & Algoritma Program (`cekKuis()`)

Fungsi `cekKuis()` bekerja berdasarkan urutan langkah berikut:

---

### 🔹 1. Inisialisasi
Di awal fungsi, kita membuat dua variabel:
```javascript
let nilai = 0;
let hasil = document.getElementById("hasil");

2.Perulangan:
for (let i = 1; i <= 5; i++) {

3.Mengambil Jawaban:
let jawaban = document.querySelector('input[name="q' + i + '"]:checked');

4.Validasi jawaban:
if (jawaban === null) {
    hasil.innerHTML = "Semua soal harus dijawab terlebih dahulu!";
    hasil.style.color = "red";
    return;
}
5.Menhitung skor:
nilai = nilai + Number(jawaban.value);

6.Menampilkan hasil:
hasil.innerHTML = "Nilai kamu adalah: " + nilai;
hasil.style.color = "green";

Fungsi kuis(reset kuis):
function resetKuis() {
    document.getElementById("quizForm").reset();
    document.getElementById("hasil").innerHTML = "";
}

