import React from 'react';
import { ShopFinder } from './components/ShopFinder';

function App() {
  return (
    <div className="min-h-screen bg-transparent font-sans">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            Local Lens
          </h1>
          <p className="text-gray-400 mt-2">Discover your next favorite spot.</p>
        </header>
        <ShopFinder />
      </main>
      <footer className="text-center p-4 mt-8 text-gray-500 text-sm">
        <p>Powered by React, Tailwind CSS, and Gemini</p>
      </footer>
    </div>
  );
}

export default App;