import frameworkData from "./framework.json";
import { useState } from "react";

export default function FrameworkListSearchFilter() {
  /** * 1. Inisialisasi State (Best Practice)
   * Menggabungkan state yang berdekatan menjadi satu objek
   **/
  const [dataForm, setDataForm] = useState({
    searchTerm: "",
    selectedTag: "",
  });

  /** * 2. Inisialisasi Handle perubahan nilai input form
   * Fungsi ini otomatis mengenali input mana yang berubah berdasarkan atribut 'name'
   **/
  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm({
      ...dataForm,
      [name]: value,
    });
  };

  /** * 3. Deklarasi Logic Search & Filter 
   * Mengambil nilai dari dataForm.searchTerm dan dataForm.selectedTag
   **/
  const _searchTerm = dataForm.searchTerm.toLowerCase();
  
  const filteredFrameworks = frameworkData.filter((framework) => {
    const matchesSearch =
      framework.name.toLowerCase().includes(_searchTerm) ||
      framework.description.toLowerCase().includes(_searchTerm);

    const matchesTag = dataForm.selectedTag
      ? framework.tags.includes(dataForm.selectedTag)
      : true;

    return matchesSearch && matchesTag;
  });

  /** Deklarasi pengambilan unique tags **/
  const allTags = [
    ...new Set(frameworkData.flatMap((framework) => framework.tags)),
  ];

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen font-sans">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          Tech Stack <span className="text-blue-600">Explorer</span>
        </h1>
        <p className="text-slate-500 text-lg">
          Daftar framework populer untuk pengembangan web modern.
        </p>
      </div>

      {/* SEARCH & FILTER SECTION */}
      <div className="max-w-6xl mx-auto mb-12 flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        
        {/* Input Search */}
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            name="searchTerm" // HARUS SAMA dengan key di state
            placeholder="Cari nama framework..."
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
            value={dataForm.searchTerm}
            onChange={handleChange} // Menggunakan fungsi handler tunggal
          />
        </div>

        {/* Select Kategori */}
        <div className="w-full md:w-72">
          <select
            name="selectedTag" // HARUS SAMA dengan key di state
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm text-slate-600 appearance-none cursor-pointer"
            style={{
              backgroundImage: "url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 1rem center",
              backgroundSize: "1em",
            }}
            value={dataForm.selectedTag}
            onChange={handleChange} // Menggunakan fungsi handler tunggal
          >
            <option value="">Semua Kategori</option>
            {allTags.map((tag, index) => (
              <option key={index} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Layout Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFrameworks.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                  {item.name}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-blue-50 text-blue-600 rounded-md">
                  {item.details.releaseYear}
                </span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {item.description}
              </p>

              <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs uppercase">
                  {item.details.developer.charAt(0)}
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-tighter">
                    Developer
                  </p>
                  <p className="text-xs font-bold text-slate-700">
                    {item.details.developer}
                  </p>
                </div>
              </div>
            </div>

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
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-200 group-hover:bg-blue-600 transition-all"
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