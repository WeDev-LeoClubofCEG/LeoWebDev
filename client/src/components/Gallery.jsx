import React, { useEffect, useState } from 'react';
import './Gallery.css';
import bg1 from '../assets/bg.jpg'; 

const imageModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  as: 'url',
});
const images = Object.values(imageModules).map((url) => ({ url }));

const Gallery = () => {
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (showAll) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [showAll]);

  const getClass = (i) => {
    const total = images.length;
    const prev = (index - 1 + total) % total;
    const next = (index + 1) % total;

    if (i === index) return 'center';
    if (i === prev) return 'left';
    if (i === next) return 'right';
    return 'back';
  };

  return (
    <section
  className={`gallery-section ${showAll ? 'fade-in' : 'fade-out'}`}
  style={{
    backgroundImage: `linear-gradient(rgba(30,26,58,0.9), rgba(30,26,58,0.9)), url(${bg1})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  }}
>

      
      <h2>Gallery</h2>

      {!showAll ? (
        <>
          <div className="coverflow-container">
            {images.map((img, i) => (
              <img
                key={i}
                src={img.url}
                alt={`img-${i}`}
                className={`coverflow-image ${getClass(i)}`}
              />
            ))}
          </div>
          <button className="view-all-btn" onClick={() => setShowAll(true)}>
            View All
          </button>
        </>
      ) : (
        <>
          <div className="tile-grid">
            {images.map((img, i) => (
              <img key={i} src={img.url} alt={`tile-${i}`} className="tile-img" />
            ))}
          </div>

        </>
      )}
    </section>
  );
};

export default Gallery;
