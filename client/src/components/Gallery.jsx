import React, { useState, useEffect } from 'react';
import './Gallery.css';

// Auto-import all images
const imageModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  as: 'url',
});

const images = Object.values(imageModules);

const IMAGES_PER_PAGE = 3;

const Gallery = () => {
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + IMAGES_PER_PAGE) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const visibleImages = images.slice(startIndex, startIndex + IMAGES_PER_PAGE);

  // If we reach end, wrap around
  const displayedImages =
    visibleImages.length === IMAGES_PER_PAGE
      ? visibleImages
      : [...visibleImages, ...images.slice(0, IMAGES_PER_PAGE - visibleImages.length)];

  return (
    <section className="gallery-section">
      <h2>Gallery</h2>
      <div className="carousel-container">
        {displayedImages.map((src, index) => (
          <img src={src} alt={`Image ${index}`} key={index} className="carousel-image" />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
