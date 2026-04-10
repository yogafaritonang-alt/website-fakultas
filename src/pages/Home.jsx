import React, { useState, useEffect } from 'react';
import { dataProdi } from '../data/prodiData';

// --- Custom SVGs for Hero Buttons ---
const IconSiakad = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2 icon-scale transition-all">
    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5M12 11v.01" />
  </svg>
);
const IconLibrary = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2 icon-scale transition-all">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    <path d="M8 7h6M8 11h8" />
  </svg>
);
const IconJournal = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2 icon-scale transition-all">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);
const IconWeb = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2 icon-scale transition-all">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

// --- Kumpulan Gambar untuk Banner Hero (Gunakan path lokal dari public/img) ---
const heroImages = [
  "/img/hero1.jpg", // Pastikan file hero1.jpg ada di public/img/
  "/img/hero2.png", // Pastikan file hero2.png ada di public/img/
  "/img/hero3.jpg"  // Pastikan file hero3.jpg ada di public/img/
];

export default function Home({ navigate }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Efek untuk mengganti gambar hero secara otomatis setiap 5 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-up">
      {/* Hero Banner */}
      <div className="hero-section position-relative overflow-hidden" style={{ background: 'none' }}>
        
        {/* Latar belakang berganti */}
        {heroImages.map((img, index) => (
          <div
            key={index}
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              backgroundImage: `url('${img}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: currentSlide === index ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: 0
            }}
          />
        ))}
        
        <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 1 }}></div>
        
        <div className="hero-content position-absolute w-100 text-center text-white" style={{ zIndex: 2, bottom: '150px' }}>
          <h1 className="display-3 fw-bold mb-3 text-shadow animate-fade-up" style={{ opacity: 0, animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            Fakultas Sains dan Teknologi
          </h1>
          <p className="fs-4 fw-light text-shadow animate-fade-up" style={{ opacity: 0, animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            Inovasi, Integritas, dan Dedikasi
          </p>

          {/* Indikator Bulatan (Dots) */}
          <div className="d-flex justify-content-center gap-2 mt-4 animate-fade-up" style={{ opacity: 0, animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`rounded-circle border-0 ${currentSlide === idx ? 'bg-white' : 'bg-white opacity-50'}`}
                style={{ 
                  width: '12px', 
                  height: '12px', 
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  padding: 0
                }}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hero Overlapping Buttons */}
      <div className="container">
        <div className="row menu-overlap mx-0 position-relative" style={{ zIndex: 3 }}>
          {[
            // LINK SUDAH DITAMBAHKAN DI SINI (Silakan diubah URL-nya jika belum sesuai)
            { title: 'SIAKAD', icon: <IconSiakad />, link: 'https://siakad.iakntarutung.ac.id' },
            { title: 'LIBRARY', icon: <IconLibrary />, link: 'https://perpustakaan.iakntarutung.ac.id' },
            { title: 'E-JOURNAL', icon: <IconJournal />, link: 'https://e-journal.iakntarutung.ac.id' },
            { title: 'WEBSITE', icon: <IconWeb />, link: 'https://www.iakntarutung.ac.id' }
          ].map((btn, idx) => (
            <a 
              key={idx} 
              href={btn.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="col-6 col-md-3 d-flex flex-column align-items-center justify-content-center menu-item"
            >
              {btn.icon}
              <span className="fw-bold text-uppercase" style={{fontSize: '0.9rem', letterSpacing: '1px'}}>{btn.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Section: Prodi */}
      <div className="container py-5 mt-4">
        <div className="text-center text-md-start mb-5">
          <p className="text-muted fs-5 mb-1">Prodi pada</p>
          <h2 className="display-6 fw-bold text-danger">Fakultas Sains dan Teknologi</h2>
        </div>
        
        <div className="row g-4">
          {dataProdi.map((prodi) => (
            <div key={prodi.id} className="col-md-4">
              <div onClick={() => navigate('prodi_detail', prodi.id)} className="card shadow-sm prodi-card h-100">
                <div className="prodi-img-wrap bg-light">
                  <img src={prodi.gambar} alt={prodi.nama} />
                  <div className="prodi-badge">{prodi.nama}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section: Visi Misi */}
      <div className="container-fluid bg-light-blue p-0 mt-5">
        <div className="row g-0 align-items-center">
          <div className="col-md-6 p-4 p-md-5 d-flex flex-column justify-content-center">
            <div className="p-md-5">
              <h2 className="display-5 fw-bold text-dark-blue mb-4 d-flex flex-column">
                <span>VISI & MISI</span>
                <span className="fs-1" style={{letterSpacing: '5px'}}>FAKULTAS</span>
              </h2>
              <p className="fs-5 text-secondary" style={{lineHeight: '1.8'}}>
                menghasilkan lulusan di bidang ilmu pengetahuan dan teknologi yang berintegritas. Fokus utama SAINTEK IAKN Tarutung adalah mengintegrasikan perkembangan teknologi dengan nilai-nilai kristiani yang inklusif untuk menghasilkan penelitian, inovasi, dan pengabdian masyarakat.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            {/* PATH GAMBAR SUDAH DIPERBAIKI (hilangkan "website-fakultas/public") */}
            <img 
              src="/img/gedung-fakultas.jpeg" 
              alt="Gedung Fakultas" 
              className="img-cover w-100"
              style={{minHeight: '400px'}}
            />
          </div>
        </div>
      </div>

      {/* Section: Kontak Kami */}
      <div className="bg-light-blue py-5 position-relative z-0 mt-5 border-top border-white border-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <p className="text-primary fw-bold text-uppercase mb-1" style={{letterSpacing: '2px'}}>Contact Us</p>
            <h2 className="display-5 fw-bold text-dark d-flex align-items-center justify-content-center gap-3">
              <span className="bg-secondary" style={{width: '60px', height: '2px'}}></span>
              Kontak <span className="text-white text-shadow">Kami</span>
              <span className="bg-secondary" style={{width: '60px', height: '2px'}}></span>
            </h2>
          </div>

          <div className="row align-items-center g-5 mt-2">
            {/* Form */}
            <div className="col-md-5">
              <div className="d-flex flex-column gap-3">
                <input type="text" placeholder="Nama" className="form-control form-control-lg border-0 shadow-sm" />
                <input type="email" placeholder="Email" className="form-control form-control-lg border-0 shadow-sm" />
                <div className="input-group input-group-lg shadow-sm rounded overflow-hidden">
                  <span className="input-group-text bg-white border-0">🇮🇩 <small className="ms-1 text-muted">▼</small></span>
                  <input type="tel" placeholder="No. Handphone" className="form-control border-0" />
                </div>
                <textarea placeholder="Saran / Kritik" rows="5" className="form-control form-control-lg border-0 shadow-sm" style={{resize: 'none'}}></textarea>
                <button className="btn btn-brown btn-lg px-5 align-self-start fw-bold mt-2 shadow-sm rounded-pill">
                  Kirim
                </button>
              </div>
            </div>

            {/* Map Graphic */}
            <div className="col-md-7 d-flex justify-content-center position-relative">
              {/* Google Maps Embed Interaktif */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63794.062895693765!2d98.89094352722167!3d2.1038380703022246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302e6cc354cda3a5%3A0xe1c9e4d89f7a6365!2sIAKN%20Tarutung%20-%20Kampus%202!5e0!3m2!1sid!2sid!4v1775825356839!5m2!1sid!2sid" 
                width="100%" 
                height="350" 
                style={{ border: 0, borderRadius: '15px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta IAKN Tarutung"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}