import React, { useState } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Ecosystem from './components/Ecosystem';
import Modal from './components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConnectWallet = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold-500 selection:text-black">
      {/* Navigation Placeholder */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="GLX Logo" className="w-10 h-10 object-contain" />
            <div className="text-2xl font-serif font-bold text-gold-500 tracking-tighter">GLX</div>
          </div>
          <button
            onClick={handleConnectWallet}
            className="px-4 py-2 text-sm font-medium text-gold-400 border border-gold-500/30 rounded-full hover:bg-gold-500/10 transition-colors cursor-pointer"
          >
            Connect Wallet
          </button>
        </div>
      </nav>

      <main>
        <Hero onAction={handleConnectWallet} />
        <Features />
        <Ecosystem />
      </main>

      <footer className="py-12 bg-black-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl font-serif font-bold text-gold-500 mb-4">GLX</div>
          <p className="text-gray-500 text-sm mb-8">
            © 2025 Gold Liquidity Exchange. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="System Update"
      >
        <p>
          The GLX platform is currently undergoing a major update to bring you the best experience.
          <br /><br />
          Please check back soon for the official launch of our Gold Liquidity Exchange services.
        </p>
      </Modal>
    </div>
  );
}

export default App;
