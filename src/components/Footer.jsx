import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 border-b border-gray-800 pb-12">
        <div>
          <h3 className="text-white font-bold text-xl mb-4">Sedap.</h3>
          <p className="text-sm leading-relaxed">Nikmati kemudahan memesan makanan favorit Anda dengan kualitas rasa yang tetap terjaga.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Hubungi Kami</h4>
          <p className="text-sm">Email: halo@sedap.id</p>
          <p className="text-sm">Telp: +62 812-3456-7890</p>
          <p className="text-sm">Alamat: Pekanbaru, Riau</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Partner Kami</h4>
          <div className="flex gap-4 grayscale opacity-50">
            <div className="w-10 h-10 bg-white rounded-lg"></div>
            <div className="w-10 h-10 bg-white rounded-lg"></div>
            <div className="w-10 h-10 bg-white rounded-lg"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 text-center text-xs">
        &copy; 2026 Sedap App - Riska Anjani 2 TI G. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;