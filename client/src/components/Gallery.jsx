import React from 'react';
import 'C:/Users/pmkir/LeoWebDev/client/src/pages/Home.css';

const Gallery = () => {
  const images = [
    'https://source.unsplash.com/random/300x200?sig=1',
    'https://source.unsplash.com/random/300x200?sig=2',
    'https://source.unsplash.com/random/300x200?sig=3',
    'https://source.unsplash.com/random/300x200?sig=4',
  ];

  return (
    <section className="gallery-section">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        {images.map((src, index) => (
          <img key={index} src={src} alt={`Gallery ${index + 1}`} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
