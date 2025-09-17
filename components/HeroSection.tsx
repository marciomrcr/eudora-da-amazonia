"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaWhatsapp } from "react-icons/fa6";

interface MediaItem {
  type: "image" | "video";
  src: string;
  alt?: string;
}

const HeroSection: React.FC = () => {
  const [currentMediaIndex, setCurrentMediaIndex] = useState<number>(0);

  const mediaItems: MediaItem[] = useMemo(
    () => [
      { type: "image", src: "/hero/hero.webp", alt: "Eudora da Amazonia" },
      { type: "image", src: "/hero/hero2.webp", alt: "Produtos Eudora" },
      { type: "image", src: "/hero/hero3.webp", alt: "Beleza Amazônica" },
      { type: "video", src: "/hero/hero.mp4" },
      { type: "video", src: "/hero/hero.2.mp4" },
    ],
    []
  );

  // const scrollToCategories = () => {
  //   const element = document.getElementById("categorias");
  //   if (element) {
  //     element.scrollIntoView({ behavior: "smooth" });
  //   }
  // };

  const nextMedia = useCallback(() => {
    setCurrentMediaIndex((prevIndex) =>
      prevIndex === mediaItems.length - 1 ? 0 : prevIndex + 1
    );
  }, [mediaItems.length]);

  const prevMedia = () => {
    setCurrentMediaIndex((prevIndex) =>
      prevIndex === 0 ? mediaItems.length - 1 : prevIndex - 1
    );
  };

  const goToMedia = (index: number) => {
    setCurrentMediaIndex(index);
  };

  useEffect(() => {
    console.log("HeroSection montado. Índice atual:", currentMediaIndex);
    console.log("Total de mídias:", mediaItems.length);
    console.log("Mídia atual:", mediaItems[currentMediaIndex]);
    console.log("URL da imagem atual:", mediaItems[currentMediaIndex]?.src);

    const interval = setInterval(() => {
      nextMedia();
    }, 5000);

    return () => clearInterval(interval);
  }, [nextMedia, currentMediaIndex, mediaItems]);

  useEffect(() => {
    console.log("Mudança de mídia para índice:", currentMediaIndex);
  }, [currentMediaIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-900 to-purple-900"
    >
      <div className="absolute inset-0 w-full h-full bg-gray-900/5">
        {mediaItems.map((media, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 z-[1] ${
              index === currentMediaIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            {media.type === "image" ? (
              <div
                className={`w-full h-full bg-cover bg-no-repeat ${
                  index === 0
                    ? "bg-center"
                    : index === 1
                    ? "bg-top"
                    : "bg-bottom"
                }`}
                style={{
                  backgroundImage: `url(${media.src})`,
                  backgroundSize: "cover",
                  backgroundPosition:
                    index === 0 ? "center" : index === 1 ? "top" : "bottom",
                }}
              />
            ) : (
              <video
                src={media.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                onLoadedData={() => console.log("Vídeo carregado:", media.src)}
                onError={() =>
                  console.error("Erro ao carregar vídeo:", media.src)
                }
              />
            )}
          </div>
        ))}
      </div>

      {/* Overlay para melhor legibilidade do texto - REMOVIDO TEMPORARIAMENTE */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-20 z-[2]"></div> */}

      <button
        onClick={prevMedia}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-[30] bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
        aria-label="Midia anterior"
      >
        <FaChevronLeft className="text-xl" />
      </button>

      <button
        onClick={nextMedia}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-[30] bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
        aria-label="Proxima midia"
      >
        <FaChevronRight className="text-xl" />
      </button>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-[30] flex space-x-2">
        {mediaItems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToMedia(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentMediaIndex
                ? "bg-pink-500"
                : "bg-white bg-opacity-50 hover:bg-opacity-80"
            }`}
            aria-label={`Ir para midia ${index + 1}`}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-[20]">
        {/* <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Eudora da Amazonia
          <span className="block text-pink-300">Beleza que Inspira</span>
        </h1>
        <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
          Descubra a linha completa Eudora do Boticário com produtos de beleza
          únicos, inspirados na riqueza da Amazonia brasileira.
        </p> */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* <button
            onClick={scrollToCategories}
            className="bg-pink-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-600 transition-colors"
          >
            Ver Produtos
          </button> */}
          <button
            onClick={() => window.open("https://wa.me/5591980784382", "_blank")}
            className="border-2 border-pink-500 text-pink-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-500 hover:text-white transition-colors flex items-center justify-center gap-2"
          >
            <FaWhatsapp className="text-xl" />
            Fale Conosco
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
