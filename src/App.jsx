// ============================================================
// App.jsx - Aplikasi Absensi Pengumpulan Laptop
// Materi: Array of Objects → useState → .map() → Card
// ============================================================

import { useState } from "react";
import "./App.css";

// ============================================================
// ARRAY OF OBJECTS - Data awal siswa (contoh data bawaan)
// Setiap objek mewakili satu siswa dengan properti tertentu
// ============================================================
const dataAwal = [
  {
    id: 1,
    nama: "Andi Saputra",
    kelas: "XII RPL 1",
    noAbsen: "05",
    merkLaptop: "ASUS VivoBook",
    status: "Sudah Mengumpulkan",
  },
  {
    id: 2,
    nama: "Bella Ramadhani",
    kelas: "XII RPL 1",
    noAbsen: "08",
    merkLaptop: "Lenovo IdeaPad",
    status: "Belum Mengumpulkan",
  },
  {
    id: 3,
    nama: "Cahyo Nugroho",
    kelas: "XII RPL 2",
    noAbsen: "11",
    merkLaptop: "HP Pavilion",
    status: "Sudah Mengumpulkan",
  },
];

function App() {
  // ============================================================
  // useState - Menyimpan array of objects ke dalam state
  // daftarSiswa = nilai state saat ini (array)
  // setDaftarSiswa = fungsi untuk mengubah/update state
  // ============================================================
  const [daftarSiswa, setDaftarSiswa] = useState(dataAwal);

  // useState untuk menyimpan nilai form input sementara
  // formData adalah satu objek dengan semua field form
  const [formData, setFormData] = useState({
    nama: "",
    kelas: "",
    noAbsen: "",
    merkLaptop: "",
    status: "Sudah Mengumpulkan",
  });

  // ============================================================
  // FORM INPUT - Fungsi untuk menangani perubahan input
  // Setiap kali pengguna mengetik, formData diperbarui
  // e.target.name → nama field, e.target.value → isi field
  // ============================================================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Spread Operator: salin data lama
      [name]: value, // Timpa hanya field yang berubah
    });
  };

  // ============================================================
  // SPREAD OPERATOR (...) - Fungsi tambah data baru
  // [...daftarSiswa] = salin semua data lama
  // Lalu tambahkan objek siswa baru di akhir array
  // ============================================================
  const handleTambahData = () => {
    // Validasi: pastikan semua field terisi
    if (
      !formData.nama ||
      !formData.kelas ||
      !formData.noAbsen ||
      !formData.merkLaptop
    ) {
      alert("Harap isi semua field terlebih dahulu!");
      return;
    }

    // Buat objek siswa baru
    const siswaBaru = {
      id: daftarSiswa.length + 1, // ID otomatis
      nama: formData.nama,
      kelas: formData.kelas,
      noAbsen: formData.noAbsen,
      merkLaptop: formData.merkLaptop,
      status: formData.status,
    };

    // Spread Operator: gabungkan array lama + data baru
    // [...daftarSiswa, siswaBaru] = array baru dengan semua data
    setDaftarSiswa([...daftarSiswa, siswaBaru]);

    // Reset form setelah data ditambahkan
    setFormData({
      nama: "",
      kelas: "",
      noAbsen: "",
      merkLaptop: "",
      status: "Sudah Mengumpulkan",
    });
  };

  // Hitung statistik otomatis dari state
  const totalData = daftarSiswa.length;
  const sudahMengumpulkan = daftarSiswa.filter(
    (s) => s.status === "Sudah Mengumpulkan"
  ).length;
  const belumMengumpulkan = daftarSiswa.filter(
    (s) => s.status === "Belum Mengumpulkan"
  ).length;

  // ============================================================
  // RENDERING - Tampilan utama aplikasi (JSX)
  // ============================================================
  return (
    <div className="app-wrapper">
      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-icon">💻</div>
        <h1 className="header-title">Absensi Pengumpulan Laptop</h1>
        <p className="header-subtitle">
          Sistem pencatatan pengumpulan laptop siswa
        </p>
      </header>

      <div className="main-content">
        {/* ── STATISTIK ── */}
        {/* Nilai statistik otomatis berubah saat data bertambah */}
        <section className="statistik-section">
          <div className="stat-card stat-total">
            <span className="stat-angka">{totalData}</span>
            <span className="stat-label">Total Data</span>
          </div>
          <div className="stat-card stat-sudah">
            <span className="stat-angka">{sudahMengumpulkan}</span>
            <span className="stat-label">Sudah Mengumpulkan</span>
          </div>
          <div className="stat-card stat-belum">
            <span className="stat-angka">{belumMengumpulkan}</span>
            <span className="stat-label">Belum Mengumpulkan</span>
          </div>
        </section>

        {/* ── FORM INPUT ── */}
        {/* Form untuk mengisi data siswa baru */}
        <section className="form-section">
          <h2 className="section-title">
            <span className="section-icon">📝</span> Tambah Data Siswa
          </h2>

          <div className="form-grid">
            {/* Input Nama Siswa */}
            <div className="form-group">
              <label className="form-label">Nama Siswa</label>
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleInputChange}
                placeholder="Contoh: Andi Saputra"
                className="form-input"
              />
            </div>

            {/* Input Kelas */}
            <div className="form-group">
              <label className="form-label">Kelas</label>
              <input
                type="text"
                name="kelas"
                value={formData.kelas}
                onChange={handleInputChange}
                placeholder="Contoh: XII RPL 1"
                className="form-input"
              />
            </div>

            {/* Input Nomor Absen */}
            <div className="form-group">
              <label className="form-label">Nomor Absen</label>
              <input
                type="text"
                name="noAbsen"
                value={formData.noAbsen}
                onChange={handleInputChange}
                placeholder="Contoh: 07"
                className="form-input"
              />
            </div>

            {/* Input Merk Laptop */}
            <div className="form-group">
              <label className="form-label">Merk Laptop</label>
              <input
                type="text"
                name="merkLaptop"
                value={formData.merkLaptop}
                onChange={handleInputChange}
                placeholder="Contoh: ASUS VivoBook"
                className="form-input"
              />
            </div>

            {/* Select Status Pengumpulan */}
            <div className="form-group form-group-full">
              <label className="form-label">Status Pengumpulan</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="form-input form-select"
              >
                <option value="Sudah Mengumpulkan">✅ Sudah Mengumpulkan</option>
                <option value="Belum Mengumpulkan">❌ Belum Mengumpulkan</option>
              </select>
            </div>
          </div>

          {/* Tombol Tambah Data */}
          <button className="btn-tambah" onClick={handleTambahData}>
            ＋ Tambah Data
          </button>
        </section>

        {/* ── DAFTAR CARD ── */}
        {/* .map() digunakan untuk mengubah array menjadi elemen JSX */}
        <section className="card-section">
          <h2 className="section-title">
            <span className="section-icon">🗂️</span> Daftar Siswa (
            {totalData} data)
          </h2>

          {/* Jika belum ada data */}
          {daftarSiswa.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada data. Silakan tambahkan data siswa.</p>
            </div>
          ) : (
            // ============================================================
            // MAP() - Mengubah setiap objek dalam array menjadi Card
            // siswa = satu objek dari array daftarSiswa
            // index = urutan ke-berapa (0, 1, 2, ...)
            // key = wajib ada di setiap elemen .map() di React
            // ============================================================
            <div className="card-grid">
              {daftarSiswa.map((siswa, index) => (
                // ── RENDERING CARD ──
                // Setiap objek ditampilkan sebagai satu Card
                <div key={siswa.id} className="card">
                  <div className="card-header">
                    <div className="card-avatar">
                      {/* Ambil inisial dari nama siswa */}
                      {siswa.nama.charAt(0).toUpperCase()}
                    </div>
                    <div className="card-identity">
                      <h3 className="card-nama">{siswa.nama}</h3>
                      <p className="card-kelas">{siswa.kelas}</p>
                    </div>
                    <div className="card-no-absen">#{siswa.noAbsen}</div>
                  </div>

                  <div className="card-body">
                    <div className="card-info-row">
                      <span className="card-info-icon">💻</span>
                      <span className="card-info-text">{siswa.merkLaptop}</span>
                    </div>

                    {/* Badge Status: Hijau = Sudah, Merah = Belum */}
                    <div
                      className={`badge ${
                        siswa.status === "Sudah Mengumpulkan"
                          ? "badge-sudah"
                          : "badge-belum"
                      }`}
                    >
                      {siswa.status === "Sudah Mengumpulkan" ? "✅" : "❌"}{" "}
                      {siswa.status}
                    </div>
                  </div>

                  <div className="card-footer">
                    Data ke-{index + 1} dari {totalData}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <p>
          🎓 Mini Project ReactJS · Materi Array of Objects ·{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;