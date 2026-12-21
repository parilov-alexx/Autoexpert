import React, { useState, useEffect } from 'react';
import './Carousel.css';

const Carousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="carousel">
      <div className="carousel__track">
        {images.map((image, index) => (
          <div
            key={index}
            className={`carousel__slide ${index === currentIndex ? 'active' : ''}`}
          >
            <img 
              src={image} 
              alt={`Автомобиль ${index + 1}`}
              className="carousel__image"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;