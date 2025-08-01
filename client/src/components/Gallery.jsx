import React, { useEffect, useState, useRef } from 'react';
import './Gallery.css';
import bg1 from '../assets/bg.jpg';

const imageModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const images = Object.values(imageModules).map((url) => ({ url }));

const Gallery = () => {
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [showCloseBtn, setShowCloseBtn] = useState(false);
  const galleryRef = useRef(null);

  // Auto slideshow for coverflow view
  useEffect(() => {
    if (showAll) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [showAll]);

  // Show/hide close button using IntersectionObserver
   // Show/hide close button using IntersectionObserver + manual fallback
  useEffect(() => {
    if (!showAll || !galleryRef.current) {
      setShowCloseBtn(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowCloseBtn(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.25,
      }
    );

    const current = galleryRef.current;
    observer.observe(current);

    // ✅ Check visibility immediately after clicking "View All"
    const rect = current.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    setShowCloseBtn(isVisible);

    return () => {
      if (current) observer.unobserve(current);
    };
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

  const goNext = () => setIndex((prev) => (prev + 1) % images.length);
  const goPrev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section
      ref={galleryRef}
      className={`gallery-section ${showAll ? 'fade-in' : 'fade-out'}`}
      style={{
        backgroundImage: `linear-gradient(rgba(30,26,58,0.9), rgba(30,26,58,0.9)), url(${bg1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        minHeight: '100vh',
        overflowY: showAll ? 'auto' : 'hidden',
      }}
    >
      <h2 className="gallery-heading">Gallery</h2>

      {/* Close Button */}
      {showAll && showCloseBtn && (
        <button
          className="close-btn"
          onClick={() => setShowAll(false)}
          aria-label="Close"
        >
          &times;
        </button>
      )}

      {!showAll ? (
        <div className="coverflow-wrapper">
          <button className="arrow left" onClick={goPrev}>
            &#10094;
          </button>

          <div className="coverflow-container">
            {images.map((img, i) => (
              <img
                key={i}
                src={img.url}
                alt={`img-${i}`}
                className={`coverflow-image ${getClass(i)} fade-in-slide`}
              />
            ))}
          </div>

          <button className="arrow right" onClick={goNext}>
            &#10095;
          </button>

          <button className="view-all-btn" onClick={() => setShowAll(true)}>
            View All
          </button>
        </div>
      ) : (
        <div className="tile-grid">
          {images.map((img, i) => (
            <img key={i} src={img.url} alt={`tile-${i}`} className="tile-img" />
          ))}
        </div>
      )}
    </section>
  );
};

export default Gallery;
