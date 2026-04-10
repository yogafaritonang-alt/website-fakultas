import React from 'react';

// Custom SVG Icons
const IconIG = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const IconFB = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const IconTwitter = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>;

export default function Footer({ navigate }) {
  return (
    // Menggunakan warna background kustom biru gelap elegan
    <footer className="pt-3 mt-auto" style={{ backgroundColor: '#1e3a8a', color: 'white' }}>
      <div className="container pb-4 pt-1">
        <div className="row g-4 mb-4">
          
          {/* Col 1: Info & Alamat Kampus */}
          <div className="col-md-5">
            <h5 className="fw-bold mb-3">Fakultas Sains dan Teknologi</h5>
            <p className="mb-2 opacity-75">
              Institut Agama Kristen Negeri (IAKN) Tarutung
            </p>
            <p className="opacity-75 mb-0" style={{ lineHeight: '1.6' }}>
              Kampus II, Jl. Raya Tarutung - Sibolga KM. 11,<br/>
              Silangkitang, Sipoholon,<br/>
              Kabupaten Tapanuli Utara, Sumatera Utara.
            </p>
          </div>

          {/* Col 2: Links */}
          <div className="col-md-4 d-flex flex-column gap-2 fw-medium">
            <h6 className="fw-bold mb-3 text-uppercase" style={{ letterSpacing: '1px' }}>Tautan Cepat</h6>
            <a href="#" onClick={(e)=>{e.preventDefault(); navigate('home')}} className="text-white text-decoration-none opacity-75 footer-link">Beranda</a>
            <a href="#" onClick={(e)=>{e.preventDefault(); navigate('about')}} className="text-white text-decoration-none opacity-75 footer-link">Tentang Kami</a>
            <a href="#" onClick={(e)=>{e.preventDefault(); navigate('prodilist')}} className="text-white text-decoration-none opacity-75 footer-link">Prodi</a>
            <a href="#" onClick={(e)=>{e.preventDefault(); navigate('contact')}} className="text-white text-decoration-none opacity-75 footer-link">Kontak Kami</a>
          </div>

          {/* Col 3: Socials */}
          <div className="col-md-3 d-flex flex-column gap-3 fw-medium">
            <h6 className="fw-bold mb-2 text-uppercase" style={{ letterSpacing: '1px' }}>Sosial Media</h6>
            <a href="#" className="text-white text-decoration-none opacity-75 footer-link d-flex align-items-center gap-2">
              <IconIG /> Instagram
            </a>
            <a href="#" className="text-white text-decoration-none opacity-75 footer-link d-flex align-items-center gap-2">
              <IconFB /> Facebook
            </a>
            <a href="#" className="text-white text-decoration-none opacity-75 footer-link d-flex align-items-center gap-2">
              <IconTwitter /> Twitter
            </a>
          </div>
        </div>

        {/* Garis Batas Bawah */}
        <div className="border-top border-light pt-4 text-center small" style={{ opacity: '0.6' }}>
          <p className="mb-0">Copyright © 2026 Website FST | All Rights Reserved | Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}