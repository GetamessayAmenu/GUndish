import React from 'react';

const ImageLightbox = ({ images = [], startIndex = 0, onClose }) => {
  const [index, setIndex] = React.useState(startIndex);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose();
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, images.length - 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onClose]);

  if (!images || images.length === 0) return null;

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, images.length - 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-w-5xl w-full relative">
        <button onClick={onClose} className="absolute top-3 right-3 bg-white/90 rounded-full p-2">✕</button>

        <img
          src={images[index].url || images[index]}
          alt={`Image ${index + 1}`}
          className="w-full h-[70vh] object-contain rounded"
        />

        <div className="absolute left-3 top-1/2 -translate-y-1/2">
          <button onClick={prev} disabled={index === 0} className="bg-white/90 rounded-full p-2">◀</button>
        </div>

        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <button onClick={next} disabled={index === images.length - 1} className="bg-white/90 rounded-full p-2">▶</button>
        </div>

        <div className="mt-2 text-center text-sm text-white">{index + 1} / {images.length}</div>
      </div>
    </div>
  );
};

export default ImageLightbox;
