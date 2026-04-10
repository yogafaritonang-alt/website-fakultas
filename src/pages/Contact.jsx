import React from 'react';

const IconMapPin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="#8b7355" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="white"></circle>
  </svg>
);

export default function Contact() {
  return (
    <div className="animate-fade-up bg-light-blue min-vh-100 py-5 position-relative z-0">
      
      <div className="container py-5 mt-4">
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
            {/* Google Maps Embed */}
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
  );
}