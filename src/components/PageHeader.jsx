import React from "react";

// Kita menggunakan destructuring untuk mengambil title, breadcrumb, dan children dari props
export default function PageHeader({ title, breadcrumb, children }) {
  return (
    <div id="pageheader-container" className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm mb-6">
      <div id="pageheader-left" className="flex flex-col">
        {/* Title dinamis */}
        <span id="page-title" className="text-3xl font-semibold text-gray-900">
          {title}
        </span>
        
        {/* Breadcrumb dinamis */}
        <div id="breadcrumb-links" className="flex items-center font-medium space-x-2 mt-2">
          <span id="breadcrumb-home" className="text-gray-400">Dashboard</span>
          <span id="breadcrumb-separator" className="text-gray-400">/</span>
          
          {/* Cek apakah breadcrumb itu array atau string */}
          {Array.isArray(breadcrumb) ? (
            breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                <span className={index === breadcrumb.length - 1 ? "text-hijau" : "text-gray-400"}>
                  {item}
                </span>
                {/* Tambahkan separator jika bukan item terakhir */}
                {index !== breadcrumb.length - 1 && <span className="text-gray-400">/</span>}
              </React.Fragment>
            ))
          ) : (
            <span id="breadcrumb-current" className="text-hijau">
              {breadcrumb}
            </span>
          )}
        </div>
      </div>

      {/* Children: Sisi kanan untuk tombol atau konten tambahan lainnya */}
      <div id="pageheader-right">
        {children}
      </div>
    </div>
  );
}