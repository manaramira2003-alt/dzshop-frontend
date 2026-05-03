import { useState, useEffect } from 'react';

const banners = [
 "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1503342452485-86ff0a7a3b92?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=2070&auto=format&fit=crop",
 "https://images.unsplash.com/photo-1530845642789-7d8a7c3c1f5b?q=80&w=2070&auto=format&fit=crop"
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent(current === banners.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? banners.length - 1 : current - 1);
  };

  return (
    <div className="relative w-full h-72 md:h-[450px] overflow-hidden rounded-xl">

      {/* Images */}
      {banners.map((img, index) => (
        <img
          key={index}
          src={img}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
            index === current ? "opacity-100 scale-100" : "opacity-0 scale-110"
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        
        <h2 className="text-3xl md:text-6xl font-bold uppercase bg-gradient-to-r from-white to-green-900 bg-clip-text text-transparent drop-shadow-lg">
        𝒲ℯ𝓁𝒸ℴ𝓂ℯ 𝓉ℴ ℰ𝓁ℯℊ𝒶𝓃𝒸ℯ

        </h2>

        <p className="text-white mt-3 text-sm md:text-lg">
          Discover the best fashion deals ✨
        </p>

        <button className="mt-5 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition">
          Shop Now
        </button>
      </div>

      {/* Prev */}
      <button 
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full text-white text-xl"
      >
        ‹
      </button>

      {/* Next */}
      <button 
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full text-white text-xl"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2">
        {banners.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              index === current ? "bg-green-500 scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>

    </div>
  );
}