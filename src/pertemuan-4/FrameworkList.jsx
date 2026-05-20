import frameworkData from "./framework.json";

export default function FrameworkList() {
  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen font-sans">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          Tech Stack <span className="text-blue-600">Explorer</span>
        </h1>
        <p className="text-slate-500 text-lg">Daftar framework populer untuk pengembangan web modern.</p>
      </div>

      {/* Grid Layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {frameworkData.map((item) => (
          <div 
            key={item.id} 
            className="group relative bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Dekorasi Background Saat Hover */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Judul & Badge */}
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                  {item.name}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-blue-50 text-blue-600 rounded-md">
                  {item.details.releaseYear}
                </span>
              </div>
              
              {/* Deskripsi */}
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {item.description}
              </p>
              
              {/* Info Developer */}
              <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                  {item.details.developer.charAt(0)}
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-tighter">Developer</p>
                  <p className="text-xs font-bold text-slate-700">{item.details.developer}</p>
                </div>
              </div>
            </div>

            {/* Tags & Action */}
            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                {item.tags.map((tag, index) => (
                  <span 
                    key={index} 
                    className="px-2.5 py-0.5 bg-white border border-slate-200 text-slate-500 text-[11px] rounded-md group-hover:border-blue-200 group-hover:bg-blue-50 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <a 
                href={item.details.officialWebsite} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-200"
              >
                Visit Documentation
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}