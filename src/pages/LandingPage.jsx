import React from 'react';
import data from '../assets/data.json';

const LandingPage = () => {
  // Mengambil ulasan dari data JSON untuk bagian Testimoni (20 Poin)
  const testimonials = data.reviews?.slice(0, 3) || [];

  return (
    <div className="bg-white overflow-x-hidden font-sans text-[#0f172a]">

      {/* 1. HERO SECTION (Layout image_633ee0.png & image_633682.png) */}
      <section id="hero" className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto bg-[#f0f9f4] rounded-[60px] p-12 md:p-20 grid md:grid-cols-2 gap-16 items-center relative">
          
          {/* Sisi Kiri: Headline & Search */}
          <div className="text-left z-10">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-[#16a34a] rounded-full animate-pulse"></span>
              <span className="text-[#16a34a] font-bold text-xs uppercase tracking-[3px]">#1 Food Delivery di Riau</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-[#0f172a] leading-[1.1] mb-8">
              Cara Termudah Menikmati <span className="text-[#16a34a]">Hidangan</span>
            </h1>
            <p className="text-[#64748b] text-lg mb-10 leading-relaxed max-w-md">
              Nikmati kelezatan autentik langsung di meja makan Anda dengan pelayanan yang cepat dan higienis dari Sedap.
            </p>
            
            {/* Search Bar */}
            <div className="bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4 max-w-2xl border border-white">
              <div className="flex-1 flex items-center px-4 md:border-r border-gray-100">
                <span className="text-gray-400 mr-3 text-lg">🔍</span>
                <input className="w-full outline-none text-sm text-[#475569] font-medium bg-transparent" placeholder="Menu favorit, kategori..." />
              </div>
              <div className="flex-1 flex items-center px-4">
                <span className="text-gray-400 mr-3 text-lg">📍</span>
                <select className="w-full outline-none text-sm text-[#64748b] bg-transparent cursor-pointer">
                  <option>Pekanbaru, Riau</option>
                  <option>Kampar</option>
                  <option>Siak</option>
                </select>
              </div>
              <button className="bg-[#16a34a] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#15803d] transition shadow-lg shadow-[#dcfce7]">
                Find now
              </button>
            </div>

            <p className="mt-8 text-sm text-[#94a3b8] font-medium">
              <span className="font-bold text-[#334155]">Popular Searches:</span> Nasi Goreng, Ayam Penyet, Sate
            </p>
          </div>

          {/* Sisi Kanan: Foto & Dekorasi */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-[95%] h-[100%] bg-[#16a34a] rounded-tl-[150px] rounded-tr-[40px] rounded-bl-[40px] rounded-br-[40px] -right-4 bottom-0 opacity-90 shadow-2xl"></div>
            <div className="relative z-10 w-full aspect-[4/5] animate-float flex items-end justify-center overflow-hidden rounded-tl-[130px] rounded-tr-[30px] rounded-bl-[30px] rounded-br-[30px]">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000" className="w-full h-full object-cover" alt="Hero Food" />
              <div className="absolute left-4 top-1/4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-xl flex items-center gap-2 border border-white/50 animate-bounce">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-sm">📧</div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-[#0f172a] leading-none">Congratulation! ✓</p>
                  <p className="text-[8px] text-[#64748b] mt-1">Pesanan Sedang Dikirim</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOGO PARTNER */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-4">
          {['Walmart', 'HubSpot', 'Google', 'airbnb', 'Dropbox', 'FedEx'].map((name, i) => (
            <div key={i} className="bg-white border border-[#f1f5f9] px-10 py-7 rounded-2xl shadow-sm flex items-center justify-center min-w-[150px]">
              <span className="font-bold text-[#555555] text-lg">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BROWSE BY CATEGORY */}
      <section id="category" className="py-20 px-6 max-w-7xl mx-auto text-left">
        <h2 className="text-4xl font-black text-[#0f172a] mb-12">Browse by category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Makanan Berat', icon: '🍱', color: 'bg-[#eff6ff]' },
            { name: 'Minuman Segar', icon: '🍹', color: 'bg-[#fef2f2]' },
            { name: 'Camilan Gurih', icon: '🥨', color: 'bg-[#fffbeb]' }
          ].map((cat, i) => (
            <div key={i} className="bg-white border border-[#f1f5f9] p-8 rounded-[30px] hover:shadow-2xl transition-all group">
              <div className={`w-14 h-14 ${cat.color} rounded-2xl mb-6 flex items-center justify-center text-2xl group-hover:bg-[#16a34a] transition-colors duration-300`}>{cat.icon}</div>
              <h3 className="font-bold text-[#1e293b] text-lg mb-1">{cat.name}</h3>
              <p className="text-[10px] text-[#94a3b8] font-medium tracking-wide">150+ Menu Tersedia</p>
            </div>
          ))}
          <div className="bg-white border border-[#f1f5f9] p-8 rounded-[30px] flex flex-col justify-center items-center text-center">
            <h3 className="text-3xl font-black text-[#0f172a] mb-1">18k+</h3>
            <p className="text-[10px] text-[#94a3b8] mb-6 font-medium">Menu siap dinikmati</p>
            <button className="bg-[#16a34a] text-white px-8 py-3 rounded-xl font-bold text-xs shadow-lg shadow-[#dcfce7]">Explore more</button>
          </div>
        </div>
      </section>

      {/* 4. PRODUK UNGGULAN */}
      <section id="produk" className="py-20 bg-gray-50/50 px-6 text-left">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-[#0f172a] mb-12">Menu Unggulan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.products?.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-[40px] border border-[#f1f5f9] hover:shadow-xl transition-all group">
                <div className="h-52 rounded-[30px] overflow-hidden mb-6">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt={item.name} />
                </div>
                <div className="px-2">
                  <h3 className="font-bold text-[#1e293b] text-lg mb-2 group-hover:text-[#16a34a] transition">{item.name}</h3>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-[#16a34a] font-black text-xl">Rp {item.price.toLocaleString('id-ID')}</p>
                    <button className="p-2 bg-[#f0f9f4] text-[#16a34a] rounded-xl hover:bg-[#16a34a] hover:text-white transition font-bold text-xs px-4 uppercase tracking-wider">Tambah</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TOP DELIVERY & PARTNER LOGOS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center text-left">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl opacity-50"></div>
            <h2 className="text-5xl font-black mb-6">Layanan Pesanan <br /> <span className="text-[#16a34a]">Paling Cepat</span></h2>
            <p className="text-[#64748b] mb-10 max-w-sm">Temukan koki terbaik kami yang siap menyajikan masakan lezat untuk harimu.</p>
            <div className="flex gap-4">
              <button className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-purple-200">Order Now</button>
              <button className="text-[#0f172a] font-bold">Learn more</button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[40px] overflow-hidden shadow-2xl h-[400px]">
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000" className="w-full h-full object-cover" alt="Chef Team" />
            </div>
            <div className="absolute -left-10 bottom-10 bg-white p-6 rounded-3xl shadow-2xl w-64 border border-gray-50">
              <p className="text-center font-bold mb-4 pb-2 border-b">Top Delivery</p>
              <div className="space-y-4">
                {[
                  { name: 'Kate Adie', role: 'Fast Driver' },
                  { name: 'John Lennon', role: 'Kitchen Chef' },
                  { name: 'Nadine Coyle', role: 'Support' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={`https://avatar-placeholder.iran.liara.run/avatar/${i + 10}`} className="w-10 h-10 rounded-full" alt="avatar" />
                    <div className="text-left">
                      <p className="text-xs font-bold">{item.name}</p>
                      <p className="text-[10px] text-gray-400">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Baris Logo Partner */}
        <div className="max-w-7xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-6 gap-10 opacity-30 grayscale items-center font-bold text-2xl">
          <span>SAMSUNG</span>
          <span>Google</span>
          <span className="italic">facebook</span>
          <span className="font-serif">Pinterest</span>
          <span className="italic">AVAYA</span>
          <span>Forbes</span>
        </div>
      </section>

      {/* 6. TESTIMONI (Layout Blog image_62bf3b.png) */}
      <section id="ulasan" className="py-20 px-6 max-w-7xl mx-auto text-left">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-5xl font-black text-[#0f172a] mb-4">Apa Kata Mereka</h2>
            <p className="text-[#64748b]">Ulasan terbaru dari pelanggan setia kami.</p>
          </div>
          <button className="bg-white border border-gray-200 text-slate-600 px-6 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition">
            View more &gt;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review, i) => (
            <div key={i} className="bg-white border border-gray-100 p-5 rounded-[30px] hover:shadow-2xl transition-all group flex flex-col h-full">
              <div className="h-52 rounded-[25px] overflow-hidden mb-6">
                <img src={`https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80`} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="Review" />
              </div>
              <div className="flex justify-between text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider mb-4 px-1">
                <span>{review.name}</span>
                <span>13 Mei 2026</span>
              </div>
              <h3 className="text-xl font-bold text-[#1e293b] mb-6 px-1 flex-grow leading-snug">
                "{review.comment}"
              </h3>
              <div className="flex justify-between items-center px-1 pt-4 border-t border-gray-50">
                <button className="bg-white border border-gray-100 text-slate-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition">
                  Keep reading
                </button>
                <span className="text-gray-300 text-xl cursor-pointer">🔖</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PROMO SECTION */}
      <section className="py-20 px-6">
        <div className="bg-[#16a34a] rounded-[50px] p-12 relative overflow-hidden shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-6 relative z-10">Promo Mahasiswa!</h3>
            <p className="text-[#dcfce7] mb-8 relative z-10 leading-relaxed">Dapatkan voucher diskon 20% khusus untuk mahasiswa Politeknik Caltex Riau.</p>
            <div className="bg-white p-2 rounded-2xl flex gap-2 relative z-10">
              <input className="flex-1 px-4 outline-none text-sm text-[#475569] font-medium" placeholder="Email kamu..." />
              <button className="bg-[#16a34a] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#15803d] transition">Kirim</button>
            </div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#22c55e] rounded-full opacity-30 shadow-inner"></div>
          </div>
      </section>

    </div>
  );
};

export default LandingPage;