import { useState, useEffect } from 'react';
import { HomePage } from './components/HomePage';
import { WhatsAppPage } from './components/WhatsAppPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'whatsapp'>('home');

  useEffect(() => {
    document.title = 'Ucup Store - Link Hub';
  }, []);

  return (
    <>
      {currentPage === 'home' && (
        <HomePage onWhatsAppClick={() => setCurrentPage('whatsapp')} />
      )}
      {currentPage === 'whatsapp' && (
        <WhatsAppPage onBack={() => setCurrentPage('home')} />
      )}
    </>
  );
}
