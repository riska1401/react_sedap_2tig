import React, { useState } from "react";
import PageHeader from "../components/PageHeader";
import data from "../assets/data.json"; 
import { FiPlus, FiSearch, FiMail, FiPhone, FiStar } from "react-icons/fi";

export default function Customers() {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const customerData = data.customers;

  // Filter Data berdasarkan pencarian nama atau email
  const filteredCustomers = customerData.filter(cust => 
    cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cust.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-[#F8FAFC] min-h-screen">
      {/* Header dengan tombol Add */}
      <PageHeader title="Customer Directory" breadcrumb="Customers">
        <button 
          onClick={() => setShowForm(true)} 
          className="bg-hijau hover:bg-green-600 text-white px-5 py-2.5 rounded-xl shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)] transition-all flex items-center gap-2 font-bold active:scale-95"
        >
          <FiPlus className="text-lg" />
          <span>Add Customer</span>
        </button>
      </PageHeader>

      {/* Bar Pencarian */}
      <div className="mb-8">
        <div className="relative w-full max-w-md group">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-hijau transition-colors" />
          <input 
            type="text" 
            placeholder="Search name, email, or ID..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-hijau/10 focus:border-hijau transition-all shadow-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Container Tabel */}
      <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-8 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Customer Info</th>
              <th className="px-8 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Contact Details</th>
              <th className="px-8 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Loyalty Tier</th>
              <th className="px-8 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Customer ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredCustomers.map((cust) => (
              <tr key={cust.id} className="group hover:bg-gray-50/50 transition-all cursor-default">
                {/* Info Utama: Nama & Avatar */}
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-hijau/10 to-hijau/5 flex items-center justify-center font-black text-hijau text-lg shadow-sm group-hover:scale-110 transition-transform">
                      {cust.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-base">{cust.name}</p>
                      <p className="text-xs text-gray-400 font-medium tracking-wide uppercase mt-0.5">Regular Member</p>
                    </div>
                  </div>
                </td>

                {/* Kontak */}
                <td className="px-8 py-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FiMail className="text-gray-300" />
                      {cust.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FiPhone className="text-gray-300" />
                      {cust.phone}
                    </div>
                  </div>
                </td>

                {/* Loyalty Tier dengan Badge Mewah */}
                <td className="px-8 py-5">
                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.1em] shadow-sm ${
                    cust.loyalty === 'Gold' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 
                    cust.loyalty === 'Silver' ? 'bg-slate-50 text-slate-500 border border-slate-100' : 
                    'bg-orange-50 text-orange-700 border border-orange-100'
                  }`}>
                    <FiStar className={cust.loyalty === 'Gold' ? 'fill-amber-600' : ''} />
                    {cust.loyalty}
                  </div>
                </td>

                {/* ID */}
                <td className="px-8 py-5">
                  <span className="font-mono text-xs font-bold text-gray-400 group-hover:text-hijau transition-colors">
                    {cust.id}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form New Customer */}
      {showForm && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-md flex items-center justify-center z-[999] p-4 animate-in fade-in duration-300">
          <div className="bg-white p-10 rounded-[3rem] w-full max-w-lg shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] animate-in zoom-in-95 duration-300">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-hijau/10 text-hijau mb-4">
                <FiPlus size={32} />
              </div>
              <h2 className="text-3xl font-black text-gray-900">New Customer</h2>
              <p className="text-gray-500">Add a new member to your restaurant system.</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                <input type="text" placeholder="e.g. Budi Raharjo" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email</label>
                  <input type="email" placeholder="name@mail.com" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone</label>
                  <input type="text" placeholder="0812..." className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Loyalty Program</label>
                <select className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none appearance-none">
                  <option>Bronze</option>
                  <option>Silver</option>
                  <option>Gold</option>
                </select>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <button onClick={() => setShowForm(false)} className="flex-1 py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors">Cancel</button>
              <button className="flex-[2] py-4 bg-hijau text-white rounded-2xl shadow-xl shadow-green-200 hover:bg-green-600 transition-all font-bold active:scale-95">Register Customer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}