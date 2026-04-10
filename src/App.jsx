import React, { useState, useEffect } from 'react';
import './App.css'; 

// Import Komponen
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Halaman
import Home from './pages/Home';
import About from './pages/About';
import ProdiList from './pages/ProdiList';
import ProdiDetail from './pages/ProdiDetail';
import Contact from './pages/Contact';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProdiId, setSelectedProdiId] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Auto scroll ke atas setiap pindah halaman
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  }, [currentView, selectedProdiId]);

  // Fungsi navigasi yang akan di-passing ke komponen lain
  const navigate = (view, prodiId = null) => {
    setCurrentView(view);
    if (prodiId) setSelectedProdiId(prodiId);
  };

  return (
    <div>
      <Navbar 
        currentView={currentView} 
        navigate={navigate} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
      />

      {/* Main Content Area */}
      <main style={{ paddingTop: currentView !== 'home' ? '80px' : '0' }}>
        {currentView === 'home' && <Home navigate={navigate} />}
        {currentView === 'about' && <About />}
        {currentView === 'prodi_list' && <ProdiList navigate={navigate} />}
        {currentView === 'prodi_detail' && <ProdiDetail navigate={navigate} selectedProdiId={selectedProdiId} />}
        {currentView === 'contact' && <Contact />}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}