import { FaShoppingCart, FaTruck, FaBan, FaDollarSign, FaArrowUp, FaArrowDown } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
  const stats = [
    {
      id: "orders",
      label: "Total Orders",
      value: "75",
      icon: <FaShoppingCart />,
      color: "from-emerald-400 to-hijau",
      shadow: "shadow-green-200",
      trend: "+12% today",
      isUp: true,
    },
    {
      id: "delivered",
      label: "Total Delivered",
      value: "175",
      icon: <FaTruck />,
      color: "from-blue-400 to-blue-600",
      shadow: "shadow-blue-200",
      trend: "+5% today",
      isUp: true,
    },
    {
      id: "canceled",
      label: "Total Canceled",
      value: "40",
      icon: <FaBan />,
      color: "from-rose-400 to-rose-600",
      shadow: "shadow-rose-200",
      trend: "-2% today",
      isUp: false,
    },
    {
      id: "revenue",
      label: "Total Revenue",
      value: "Rp 12.8M",
      icon: <FaDollarSign />,
      color: "from-amber-400 to-amber-600",
      shadow: "shadow-amber-200",
      trend: "+18% today",
      isUp: true,
    },
  ];

  return (
    <div className="p-8 bg-[#F8FAFC] min-h-screen">
      <PageHeader title="Dashboard Overview" breadcrumb="Home" />

      {/* Grid Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`group bg-white rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2`}
          >
            <div className="flex items-center justify-between mb-4">
              {/* Icon dengan Gradient Box */}
              <div className={`p-4 bg-gradient-to-br ${stat.color} rounded-2xl text-white text-xl shadow-lg ${stat.shadow} group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              
              {/* Trend Indicator */}
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter ${stat.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.isUp ? <FaArrowUp /> : <FaArrowDown />}
                {stat.trend}
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-3xl font-black text-gray-800 tracking-tight">
                {stat.value}
              </span>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">
                {stat.label}
              </span>
            </div>
            
            {/* Dekorasi Garis Halus di Bawah */}
            <div className="w-full h-1 bg-gray-50 rounded-full mt-6 overflow-hidden">
               <div className={`h-full bg-gradient-to-r ${stat.color} w-2/3`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder untuk section tambahan agar dashboard tidak terlihat kosong */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 h-64 flex items-center justify-center text-gray-300 font-bold uppercase tracking-widest italic">
          Sales Chart Placeholder
        </div>
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 h-64 flex items-center justify-center text-gray-300 font-bold uppercase tracking-widest italic">
          Recent Activity
        </div>
      </div>
    </div>
  );
}