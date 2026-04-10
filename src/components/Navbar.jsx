import React from 'react';
import { Menu, X } from 'lucide-react';

// Custom SVG Icons (untuk menggantikan icon lucide yang dihapus)
const IconIG = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const IconFB = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const IconTwitter = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>;

export default function Navbar({ currentView, navigate, isMenuOpen, setIsMenuOpen }) {
  return (
    <header className={`fixed-top transition-all ${currentView === 'home' ? 'navbar-transparent text-white' : 'navbar-solid text-dark'}`}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center py-3">
          {/* Logo Area */}
          <div className="d-flex align-items-center gap-3 cursor-pointer" onClick={() => navigate('home')} style={{cursor: 'pointer'}}>
          <div className="d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px'}}>
            <img src="/img/logo.png" alt="Logo" className="img-fluid" />
        </div>
            <div className="d-none d-sm-block lh-sm">
              <span className="d-block small opacity-75">Fakultas Sains dan Teknologi</span>
              <span className="d-block fs-5 fw-bold">IAKN Tarutung</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="d-none d-md-flex align-items-center gap-4 fw-medium">
            <span onClick={() => navigate('home')} className={`nav-link-custom ${currentView === 'home' ? 'nav-active' : ''}`}>Beranda</span>
            <span onClick={() => navigate('about')} className={`nav-link-custom ${currentView === 'about' ? 'nav-active' : ''}`}>Tentang kami</span>
            <span onClick={() => navigate('prodi_list')} className={`nav-link-custom ${currentView.includes('prodi') ? 'nav-active' : ''}`}>Prodi</span>
            <span onClick={() => navigate('contact')} className={`nav-link-custom ${currentView === 'contact' ? 'nav-active' : ''}`}>Kontak Kami</span>
            
            <div className="d-flex gap-3 ps-3 border-start border-secondary">
              <a href="#" className="text-inherit nav-link-custom"><IconIG /></a>
              <a href="#" className="text-inherit nav-link-custom"><IconFB /></a>
              <a href="#" className="text-inherit nav-link-custom"><IconTwitter /></a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button className="btn btn-link d-md-none text-inherit p-0" onClick={() => setIsMenuOpen(!isMenuOpen)} style={{color: 'inherit'}}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="d-md-none bg-white text-dark shadow position-absolute w-100 start-0 border-top">
          <div className="d-flex flex-column p-3 gap-2">
            <button onClick={() => navigate('home')} className="btn text-start border-bottom rounded-0 py-2">Beranda</button>
            <button onClick={() => navigate('about')} className="btn text-start border-bottom rounded-0 py-2">Tentang kami</button>
            <button onClick={() => navigate('prodi_list')} className="btn text-start border-bottom rounded-0 py-2">Prodi</button>
            <button onClick={() => navigate('contact')} className="btn text-start rounded-0 py-2">Kontak Kami</button>
          </div>
        </div>
      )}
    </header>
  );
}
