import React from 'react';

export default function About() {
  return (
    <div className="animate-fade-up">
      {/* Header Banner */}
      <div className="position-relative bg-dark text-white text-center py-5 mb-5" style={{ minHeight: '30vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundImage: "url('/img/banner-about.png')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: '0.3' }}></div>
        <div className="position-relative z-1">
          <h1 className="display-4 fw-bold">Tentang Kami</h1>
          <p className="lead">Mengenal lebih dekat Fakultas Sains dan Teknologi IAKN Tarutung</p>
        </div>
      </div>

      <div className="container py-5 mb-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <h2 className="fw-bold text-dark-blue mb-4">Sejarah Fakultas</h2>
            <div className="rounded bg-danger mb-4" style={{width: '80px', height: '4px'}}></div>
            <p className="fs-5 text-secondary" style={{lineHeight: '1.8'}}>
              Fakultas Sains dan Teknologi (FST) Institut Agama Kristen Negeri (IAKN) Tarutung resmi didirikan dengan tujuan untuk mengintegrasikan ilmu pengetahuan dan perkembangan teknologi modern dengan nilai-nilai kristiani.
            </p>
            <p className="fs-5 text-secondary" style={{lineHeight: '1.8'}}>
              Berlokasi di Kampus II, Kabupaten Tapanuli Utara, FST terus berkomitmen mencetak generasi unggul yang tidak hanya cerdas secara intelektual, tetapi juga memiliki integritas dan karakter yang kuat dalam berkontribusi bagi masyarakat luas.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="position-relative p-3">
              <div className="position-absolute top-0 end-0 bg-light-blue rounded-4" style={{ width: '80%', height: '80%', zIndex: -1, transform: 'translate(20px, -20px)' }}></div>
              <img 
                src="/img/gedung-about.png" 
                alt="Gedung Kampus" 
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
