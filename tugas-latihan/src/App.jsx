import { useState } from "react";

export default function App() {
  const [showDetail, setShowDetail] = useState(false); // state untuk menampilkan/menyembunyikan data diri

  return (
    <div className="min-h-screen bg-lilac-light text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-lilac-dark text-white py-10 text-center shadow-lg">
        <img
          src="/pic1.jpg"
          alt="Foto Profil"
          className="w-32 h-32 mx-auto rounded-full border-4 border-white shadow-md object-cover"
        />
        <h1 className="text-3xl font-bold mt-4">Keira Rumangkang</h1>
        <p className="text-lilac-light mt-2 text-lg">Informatika | Semester 5</p>
      </header>

      {/* Tentang Saya */}
      <section className="max-w-3xl mx-auto mt-10 px-6 text-center">
        <h2 className="text-2xl font-semibold text-lilac-dark mb-3">Tentang Saya</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Halo! Nama saya <b>Keira Rumangkang</b>, umur saya 19 tahun. Saya sekarang adalah mahasiswa
          Universitas Klabat (UNKLAB) tingkat 3 semester 5, jurusan Informatika.
        </p>

        {/* Tombol untuk menampilkan data diri */}
        <button
          onClick={() => setShowDetail(!showDetail)}
          className="bg-lilac-dark text-white px-5 py-2 rounded-full shadow-md hover:bg-lilac transition-all font-semibold"
        >
          {showDetail ? "Sembunyikan Data Diri" : "Lihat Data Diri"}
        </button>

        {/* Data Diri */}
        {showDetail && (
          <div className="mt-6 bg-white p-6 rounded-xl shadow-md border border-lilac/30 animate-fadeIn text-left">
            <h3 className="text-xl font-semibold text-lilac-dark mb-3">Data Diri Lengkap</h3>
            <ul className="space-y-1 text-gray-700">
              <li>📛 <b>Nama Lengkap:</b> Keira Rumangkang</li>
              <li>🎓 <b>Program Studi:</b> Informatika</li>
              <li>🏫 <b>Universitas:</b> Universitas Klabat (UNKLAB)</li>
              <li>📅 <b>Tanggal Lahir:</b> 12 Mei 2006</li>
              <li>📍 <b>Alamat:</b> Manado, Sulawesi Utara</li>
              <li>📞 <b>No. HP:</b> +62 812-3456-7890</li>
            </ul>
          </div>
        )}
      </section>

      {/* Hobi */}
      <section className="max-w-3xl mx-auto mt-10 px-6">
        <h2 className="text-2xl font-semibold text-lilac-dark mb-3">Hobi</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            "Memasak",
            "Menyanyi",
            "Membaca Komik",
            "Menonton Anime",
            "Menonton K-Drama",
            "Makan Makanan Manis",
          ].map((hobi) => (
            <div
              key={hobi}
              className="bg-white shadow-md p-4 rounded-xl text-center border border-lilac/20 hover:scale-105 transition-transform"
            >
              <p className="font-medium text-lilac-dark">{hobi}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kontak */}
      <section className="max-w-3xl mx-auto mt-10 px-6 pb-16 text-center">
        <h2 className="text-2xl font-semibold text-lilac-dark mb-3">Kontak</h2>
        <p className="text-gray-700 mb-2">
          📧 Email:{" "}
          <a
            href="mailto:keira@example.com"
            className="text-lilac-dark underline hover:text-lilac-dark/80"
          >
            keira@example.com
          </a>
        </p>
        <p className="text-gray-700 mb-4">📍 Lokasi: Manado, Indonesia</p>
        <button
          className="bg-lilac-dark text-white px-6 py-2 rounded-full shadow-md hover:bg-lilac font-semibold"
          onClick={() => alert("CV sedang diunduh...")}
        >
          📄 Download CV
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 py-4 border-t border-lilac/30 text-sm">
        © {new Date().getFullYear()} Keira Rumangkang — Dibuat dengan 💜 TailwindCSS
      </footer>
    </div>
  );
}
