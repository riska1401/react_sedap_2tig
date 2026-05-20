import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        {/* Kode Status */}
        <p className="text-6xl font-extrabold text-hijau">404</p>
        
        {/* Judul Utama */}
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Halaman Tidak Ditemukan
        </h1>
        
        {/* Deskripsi */}
        <p className="mt-6 text-base leading-7 text-gray-600">
          Maaf, kami tidak dapat menemukan halaman yang Anda cari. 
          Mungkin link tersebut salah atau sudah dihapus.
        </p>

        {/* Tombol Aksi */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            to="/"
            className="rounded-md bg-hijau px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 transition-all"
          >
            Kembali ke Dashboard
          </Link>
          <Link to="/support" className="text-sm font-semibold text-gray-900 hover:text-hijau">
            Hubungi Support <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}