import React, { useState, useEffect } from 'react';
import { ChevronRight, Download } from 'lucide-react';
import { exportToPDF } from './utils/pdfExport';
import { 
  HeroSlide, 
  ServicesSlide
} from './components/Slides';
import { 
  WhyChooseUsSlide, 
  ContactSlide 
} from './components/NewSlides';
import "./App.css";

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    'hero',
    'services',
    'why-choose-us',
    'contact'
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleExportPDF = async () => {
    await exportToPDF(slides, setCurrentSlide);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.ctrlKey && event.key === 'p') {
        event.preventDefault();
        handleExportPDF();
      }
      if (event.key === 'ArrowLeft') {
        prevSlide();
      }
      if (event.key === 'ArrowRight') {
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative">
      {/* Professional Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white">CheckMate Solutions</div>
          <div className="flex space-x-4 items-center">
            <button
              onClick={handleExportPDF}
              title="Export as PDF (Ctrl+P)"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </button>
            <span className="text-sm text-gray-400 mr-2">{currentSlide + 1} / {slides.length}</span>
            {slides.map((slide, index) => (
              <button
                key={slide}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-yellow-500 w-8 shadow-lg shadow-yellow-500/30' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Slide Content */}
      <div className="py-20" data-slide-container>
        {currentSlide === 0 && <HeroSlide />}
        {currentSlide === 1 && <ServicesSlide />}
        {currentSlide === 2 && <WhyChooseUsSlide />}
        {currentSlide === 3 && <ContactSlide onExportPDF={handleExportPDF} />}
      </div>

      {/* Professional Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="fixed left-6 top-1/2 transform -translate-y-1/2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white p-3 rounded-full shadow-lg border border-gray-600 hover:border-gray-500 transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5 rotate-180" />
      </button>
      <button
        onClick={nextSlide}
        className="fixed right-6 top-1/2 transform -translate-y-1/2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white p-3 rounded-full shadow-lg border border-gray-600 hover:border-gray-500 transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default App;
