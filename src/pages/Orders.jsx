import React, { useState } from "react";
import PageHeader from "../components/PageHeader";
import data from "../assets/data.json"; 
import { FiPlus, FiSearch, FiCalendar, FiDollarSign } from "react-icons/fi"; // Install react-icons jika belum

export default function Orders() {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const orderData = data.orders;

  // Filter sederhana agar dashboard terasa interaktif
  const filteredOrders = orderData.filter(order => 
    order.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-[#F8FAFC] min-h-screen">
      {/* Page Header Modern */}
      <PageHeader title="Orders Management" breadcrumb="Order List">
        <button 
          onClick={() => setShowForm(true)} 
          className="bg-hijau hover:bg-green-600 text-white px-5 py-2.5 rounded-xl shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)] transition-all flex items-center gap-2 font-bold active:scale-95"
        >
          <FiPlus className="text-lg" />
          <span>New Order</span>
        </button>
      </PageHeader>

      {/* Kontrol Tabel: Search & Filter */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-hijau transition-colors" />
          <input 
            type="text" 
            placeholder="Search by ID or customer name..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-hijau/20 focus:border-hijau transition-all shadow-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 text-sm font-medium text-gray-500">
          <span>Showing {filteredOrders.length} orders</span>
        </div>
      </div>

      {/* Tabel Modern */}
      <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Order ID</th>
                <th className="px-6 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Customer</th>
                <th className="px-6 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Status</th>
                <th className="px-6 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Revenue</th>
                <th className="px-6 py-5 font-bold text-gray-400 uppercase text-[11px] tracking-widest">Date</th>
                <th className="px-6 py-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="group hover:bg-gray-50/80 transition-all cursor-default">
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold group-hover:bg-hijau group-hover:text-white transition-colors">
                      #{order.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center font-bold text-gray-500 text-sm">
                        {order.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-700">{order.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                      order.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 
                      order.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                        order.status === 'Completed' ? 'bg-emerald-600' : 
                        order.status === 'Pending' ? 'bg-orange-600' : 'bg-rose-600'
                      }`} />
                      {order.status}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-black text-gray-900">{order.total}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <FiCalendar className="opacity-50" />
                      {order.date}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form Modern */}
      {showForm && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-[8px] flex items-center justify-center z-[999] p-4 animate-in fade-in duration-300">
          <div className="bg-white p-10 rounded-[2.5rem] w-full max-w-lg shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] animate-in zoom-in-95 duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Create Order</h2>
              <p className="text-gray-500 mt-2">Fill the form below to register a new transaction.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Customer Info</label>
                <div className="relative">
                   <input type="text" placeholder="e.g. Riska Anjani" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Status</label>
                  <select className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none appearance-none">
                    <option>Pending</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Order Date</label>
                  <input type="date" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Total Revenue</label>
                <div className="relative group">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-gray-400 group-focus-within:text-hijau">Rp</span>
                  <input type="number" placeholder="0" className="w-full p-4 pl-12 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-hijau transition-all outline-none" />
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <button 
                onClick={() => setShowForm(false)} 
                className="flex-1 py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
              >
                Discard
              </button>
              <button 
                className="flex-[2] py-4 bg-hijau text-white rounded-2xl shadow-lg shadow-green-200 hover:bg-green-600 transition-all font-bold active:scale-95"
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}