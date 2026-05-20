import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-green-200">S</div>
          <span className="text-2xl font-bold tracking-tight text-gray-900">Sedap.</span>
        </div>
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <li><a href="#hero" className="hover:text-green-600 transition">Beranda</a></li>
          <li><a href="#produk" className="hover:text-green-600 transition">Menu Spesial</a></li>
          <li><a href="#tentang" className="hover:text-green-600 transition">Tentang Kami</a></li>
        </ul>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-green-600 transition">Masuk</Link>
          <Link to="/register" className="bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-green-700 transition shadow-md shadow-green-100">
            Daftar
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;