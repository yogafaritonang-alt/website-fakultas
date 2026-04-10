import React from 'react';
import { dataProdi } from '../data/prodiData';

// Menggunakan SVG manual pengganti ChevronRight dari lucide-react
const IconChevron = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{transform: 'rotate(180deg)'}}>
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

export default function ProdiDetail({ navigate, selectedProdiId }) {
  const prodiInfo = dataProdi.find(p => p.id === selectedProdiId);

  // Jika data tidak ditemukan
  if (!prodiInfo) return <div className="text-center py-5 mt-5">Data tidak ditemukan.</div>;

  return (
    <div className="animate-fade-up bg-light-blue py-5 min-vh-100">
      <div className="container py-4">
        <button onClick={() => navigate('home')} className="btn btn-link text-primary d-flex align-items-center text-decoration-none mb-4 p-0 fw-medium">
          <IconChevron /> <span className="ms-1">Kembali ke Beranda</span>
        </button>
        
        <div className="row g-5 align-items-center">
          {/* Left Side: Large Image (Mengambil dari prodiData) */}
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow-lg bg-white" style={{height: '450px'}}>
              <img 
                src={prodiInfo.detailImage} 
                alt={prodiInfo.nama} 
                className="img-cover"
              />
            </div>
          </div>
          
          {/* Right Side: Content */}
          <div className="col-lg-6">
            <h1 className="display-5 fw-bold text-dark mb-3 d-flex align-items-center">
              PRODI {prodiInfo.nama}
            </h1>
            <div className="rounded bg-info opacity-75 mb-4" style={{width: '100px', height: '5px'}}></div>
            
            <p className="fs-5 text-dark-blue mb-5" style={{lineHeight: '1.8'}}>
              {prodiInfo.deskripsi}
            </p>

            {/* Small Thumbnails (Mengambil dari array thumbnails di prodiData) */}
            <div className="row g-3">
              {prodiInfo.thumbnails.map((thumb, idx) => (
                <div key={idx} className="col-4">
                  <div className="rounded-3 overflow-hidden shadow-sm" style={{height: '120px', backgroundColor: '#e2e8f0'}}>
                    <img src={thumb} className="img-cover" alt={`Thumb ${idx + 1}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
