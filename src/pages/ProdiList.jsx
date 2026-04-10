import React from 'react';
import { dataProdi } from '../data/prodiData';

export default function ProdiList({ navigate }) {
  return (
    <div className="animate-fade-up bg-light pb-5 min-vh-100">
      {/* Header Banner */}
      <div className="position-relative bg-primary text-white text-center py-5 mb-5" style={{ minHeight: '30vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundImage: "url('/img/banner-prodi.png')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: '0.4' }}></div>
        <div className="position-relative z-1">
          <h1 className="display-4 fw-bold">Program Studi</h1>
          <p className="lead">Pilihan Program Studi Unggulan di Fakultas Sains dan Teknologi</p>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-5 justify-content-center">
          {dataProdi.map((prodi) => (
            <div key={prodi.id} className="col-lg-4 col-md-6">
              <div 
                onClick={() => navigate('prodi_detail', prodi.id)} 
                className="card h-100 shadow-sm border-0 prodi-card overflow-hidden" 
                style={{cursor: 'pointer'}}
              >
                {/* Gambar Prodi */}
                <div className="bg-secondary" style={{ height: '320px', overflow: 'hidden' }}>
                  <img src={prodi.gambar} alt={prodi.nama} className="w-100 h-100 object-fit-cover" style={{ transition: 'transform 0.5s' }} />
                </div>
                
                {/* Konten Card */}
                <div className="card-body p-4 bg-white position-relative">
                  <div className="position-absolute top-0 start-0 translate-middle-y ms-4 bg-danger text-white px-3 py-1 rounded shadow-sm fw-bold small">
                    FST IAKN
                  </div>
                  <h4 className="card-title text-dark-blue fw-bold mb-3 mt-3">{prodi.nama}</h4>
                  <p className="card-text text-secondary mb-4">{prodi.deskripsi.substring(0, 110)}...</p>
                  
                  <span className="text-primary fw-bold d-flex align-items-center gap-1">
                    Lihat Detail 
                    <span className="fs-5">→</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
