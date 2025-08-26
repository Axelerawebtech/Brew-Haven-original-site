import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar/Navbar';

const Gallery = () => {
  const images = [
    { src: '/img-1.jpg', alt: 'Menu 1' },
    { src: '/img-2.jpg', alt: 'Menu 2' },
    { src: '/img-3.jpg', alt: 'Menu 3' },
    { src: '/img-4.jpg', alt: 'Menu 4' },
    { src: '/img-5.jpg', alt: 'Menu 5' },
    { src: '/img-6.jpg', alt: 'Menu 6' },
    { src: '/img-7.jpg', alt: 'Menu 7' },
    { src: '/img-8.jpg', alt: 'Menu 8' },
    { src: '/img-9.jpg', alt: 'Menu 9' },
  ];

  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const openModal = (index) => {
    setSelectedImageIndex(index);
    window.history.pushState({ image: index }, '', `?image=${index}`);
  };

  const closeModal = () => {
    setSelectedImageIndex(null);
    window.history.pushState({}, '', window.location.pathname);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
    window.history.replaceState({}, '', `?image=${(selectedImageIndex + 1) % images.length}`);
  };

  const prevImage = () => {
    const newIndex = selectedImageIndex === 0 ? images.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(newIndex);
    window.history.replaceState({}, '', `?image=${newIndex}`);
  };

  // Handle back button
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const imageIndex = params.get('image');
      setSelectedImageIndex(imageIndex !== null ? parseInt(imageIndex) : null);
    };

    window.addEventListener('popstate', onPopState);

    // On mount: check if URL has ?image=
    onPopState();

    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <>
      <Navbar />
      <div className='container mx-auto p-4 bg-[#241D1D]'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-40'>
          {images.slice(0, 100).map((image, index) => (
            <div key={index} className='text-center'>
              <img
                src={image.src}
                alt={image.alt}
                className='w-full h-full rounded-lg mt-2 cursor-pointer'
                onClick={() => openModal(index)}
              />
            </div>
          ))}
        </div>

        {selectedImageIndex !== null && (
          <div
            className='fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50'
            onClick={closeModal}
          >
            <div
              className='relative w-full h-full flex justify-center items-center'
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className='absolute left-0 top-0 w-1/2 h-full md:hidden z-10'
                onClick={prevImage}
              />
              <div
                className='absolute right-0 top-0 w-1/2 h-full md:hidden z-10'
                onClick={nextImage}
              />

              <button
                onClick={prevImage}
                className='hidden md:block absolute left-2 top-1/2 transform -translate-y-1/2 text-white text-5xl font-bold z-10 drop-shadow-lg hover:scale-110 transition'
              >
                &lt;
              </button>

              <img
                src={images[selectedImageIndex].src}
                alt={images[selectedImageIndex].alt}
                className='max-h-[80vh] w-auto object-contain rounded-lg shadow-xl'
              />

              <button
                onClick={nextImage}
                className='hidden md:block absolute right-2 top-1/2 transform -translate-y-1/2 text-white text-5xl font-bold z-10 drop-shadow-lg hover:scale-110 transition'
              >
                &gt;
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Gallery;
