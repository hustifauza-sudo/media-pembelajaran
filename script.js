// 1. FUNGSI PERPINDAHAN HALAMAN (SPA)
function tampilkanHalaman(idHalaman) {
    let semuaHalaman = document.querySelectorAll('.page');
    semuaHalaman.forEach(halaman => {
        halaman.classList.remove('active');
    });
    document.getElementById(idHalaman).classList.add('active');
}

// 2. FUNGSI SHOW / HIDE PEMBAHASAN URAIAN
function togglePembahasan(idPembahasan) {
    let kotak = document.getElementById(idPembahasan);
    if (kotak.style.display === "block") {
        kotak.style.display = "none";
    } else {
        kotak.style.display = "block";
    }
}

// 3. LOGIKA HITUNG SKOR KUIS OTOMATIS (PG + ISIAN)
function kalkulasiSkorKuis() {
    // Kunci Jawaban PG
    const kunciPG = {
        pg1: "B", // Median = 6
        pg2: "A", // Modus = 5
        pg3: "B", // Jangkauan = 9 - 5 = 4
        pg4: "B", // Mean = 16
        pg5: "B"  // Nilai Budi = 82
    };

    // Kunci Jawaban Isian Singkat
    const kunciIsian = {
        isian6: 8,   // Mean = 8
        isian7: 7.5, // Q3 = 7.5
        isian8: 157, // Rata-rata Gabungan = 157 cm
        isian9: 60,  // Persentase Laki-laki = 60%
        isian10: 29  // Rata-rata baru = (16 * 2) - 3 = 29
    };

    let jumlahBenar = 0;

    // Cek Pilihan Ganda (1 - 5)
    for (let i = 1; i <= 5; i++) {
        let nilaiTerpilih = document.querySelector(`input[name="pg${i}"]:checked`);
        if (nilaiTerpilih && nilaiTerpilih.value === kunciPG[`pg${i}`]) {
            jumlahBenar++;
        }
    }

    // Cek Isian Singkat (6 - 10)
    for (let i = 6; i <= 10; i++) {
        let isiUser = parseFloat(document.getElementById(`isian${i}`).value);
        if (!isNaN(isiUser) && isiUser === kunciIsian[`isian${i}`]) {
            jumlahBenar++;
        }
    }

    // Total soal objektif ada 10. Nilai maksimal = 100.
    let skorAkhir = jumlahBenar * 10;

    // Menampilkan Box Hasil
    document.getElementById('hasil-skor').style.display = 'block';
    document.getElementById('teks-skor').innerText = skorAkhir;
    document.getElementById('detail-benar').innerText = `Anda menjawab benar ${jumlahBenar} dari 10 soal objektif.`;

    // Pesan Motivasi Berdasarkan Skor
    let pesan = document.getElementById('pesan-motivasi');
    if (skorAkhir === 100) {
        pesan.innerText = "🏆 Sempurna! Kamu menguasai semua materi hingga level HOTS!";
    } else if (skorAkhir >= 70) {
        pesan.innerText = "✨ Hebat! Pemahamanmu sudah sangat bagus. Pertahankan!";
    } else {
        pesan.innerText = "📚 Jangan menyerah! Coba baca kembali bagian materi dan ulangi kuisnya.";
    }

    // Scroll otomatis ke kotak skor agar siswa langsung lihat hasilnya
    document.getElementById('hasil-skor').scrollIntoView({ behavior: 'smooth' });
}