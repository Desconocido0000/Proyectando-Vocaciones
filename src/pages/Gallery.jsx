import React from 'react';
import { editions } from '../components/editionsData';
import ImageCarousel from '../components/ImageCarousel';
import '../css/Gallery.css';

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="gallery-header">
        <h2>Nuestra Evolución</h2>
        <p style={{marginTop: '10px', color: '#666'}}>Historia de ediciones pasadas</p>
      </div>

      {editions.map((edition, index) => {
        // Alternar: Pares normal, Impares invertido
        const isReverse = index % 2 !== 0; 
        
        return (
          <div 
            key={edition.id} 
            className={`edition-row ${isReverse ? 'reverse' : ''}`}
          >
            {/* COLUMNA DE TEXTO */}
            <div className="text-column">
              {/* Número grande de fondo */}
              <span className="version-tag">{edition.version}</span>
              
              <div className="edition-content-wrapper">
                <h3 className="edition-title">
                  {edition.title}
                  <span className="badge-year">{edition.year}</span>
                </h3>
                
                <p className="edition-desc">{edition.description}</p>
                
                <div className="features-grid">
                  {edition.features.map((feature) => (
                    <span key={feature} className="feature-pill">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMNA DE IMAGENES (CARRUSEL) */}
            <div className="image-column">
              <ImageCarousel images={edition.images} />
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default Gallery;