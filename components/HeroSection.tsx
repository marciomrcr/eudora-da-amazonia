"use client";

import React, { useCallback, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaWhatsapp } from "react-icons/fa6";
import heroData from "../data/heroData.json";

const HeroSection: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const slides = heroData.heroSlides;

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentSlideIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50"
    >
      {/* Navegação Desktop */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/80 text-amber-700 p-3 rounded-full hover:bg-white hover:shadow-lg transition-all"
        aria-label="Slide anterior"
      >
        <FaChevronLeft className="text-xl" />
      </button>

      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/80 text-amber-700 p-3 rounded-full hover:bg-white hover:shadow-lg transition-all"
        aria-label="Próximo slide"
      >
        <FaChevronRight className="text-xl" />
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlideIndex
                ? "bg-amber-600"
                : "bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slides Container */}
      <div className="relative w-full h-screen">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === currentSlideIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Layout Desktop */}
            <div className="hidden md:flex w-full h-[87%]">
              {/* Lado Esquerdo - Texto */}
              <div className="flex-1 flex flex-col justify-center items-start px-12 lg:px-20 bg-gradient-to-r from-amber-50 to-amber-100/50">
                <div className="max-w-lg">
                  {/* Desconto Badge */}
                  <div className="inline-block bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-semibold mb-4 transform -rotate-2">
                    {slide.discount}
                  </div>

                  {/* Título Principal */}
                  <h1 className="text-5xl lg:text-6xl font-bold text-amber-900 mb-2 tracking-tight">
                    {slide.title}
                  </h1>

                  {/* Subtítulo */}
                  <h2 className="text-2xl lg:text-3xl text-amber-800 mb-4 font-light">
                    {slide.subtitle}
                  </h2>

                  {/* Descrição */}
                  <p className="text-xl text-amber-700 mb-2 italic">
                    {slide.description}
                  </p>

                  {/* Sabor */}
                  <p className="text-lg text-amber-600 mb-8">{slide.flavor}</p>

                  {/* Botões */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-amber-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-colors shadow-lg">
                      {slide.buttonText}
                    </button>
                    <button
                      onClick={() =>
                        window.open(
                          `https://wa.me/${heroData.contact.whatsapp}`,
                          "_blank"
                        )
                      }
                      className="border-2 border-amber-600 text-amber-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-amber-600 hover:text-white transition-colors flex items-center justify-center gap-2"
                    >
                      <FaWhatsapp className="text-xl" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>

              {/* Lado Direito - Imagem */}
              <div className="flex-1 relative">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                  }}
                />
                {/* Gradient overlay sutil */}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-amber-50/20" />
              </div>
            </div>

            {/* Layout Mobile */}
            <div className="md:hidden flex flex-col w-full h-full">
              {/* Imagem Superior */}
              <div className="h-1/2 relative">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-50/30" />
              </div>

              {/* Texto Inferior */}
              <div className="h-1/2 flex flex-col justify-center items-center px-6 bg-gradient-to-b from-amber-50 to-amber-100">
                <div className="text-center max-w-sm">
                  {/* Desconto Badge */}
                  <div className="inline-block bg-amber-500 text-white px-3 py-1 rounded-lg text-xs font-semibold mb-3 transform -rotate-1">
                    {slide.discount}
                  </div>

                  {/* Título */}
                  <h1 className="text-3xl font-bold text-amber-900 mb-2">
                    {slide.title}
                  </h1>

                  {/* Subtítulo */}
                  <h2 className="text-xl text-amber-800 mb-3 font-light">
                    {slide.subtitle}
                  </h2>

                  {/* Descrição */}
                  <p className="text-lg text-amber-700 mb-2 italic">
                    {slide.description}
                  </p>

                  {/* Sabor */}
                  <p className="text-sm text-amber-600 mb-6">{slide.flavor}</p>

                  {/* Botões */}
                  <div className="flex flex-col gap-3 w-full">
                    <button className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors shadow-lg w-full">
                      {slide.buttonText}
                    </button>
                    <button
                      onClick={() =>
                        window.open(
                          `https://wa.me/${heroData.contact.whatsapp}`,
                          "_blank"
                        )
                      }
                      className="border-2 border-amber-600 text-amber-600 px-6 py-2 rounded-lg font-semibold hover:bg-amber-600 hover:text-white transition-colors flex items-center justify-center gap-2 w-full"
                    >
                      <FaWhatsapp />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navegação Mobile Touch */}
      <div className="md:hidden absolute inset-0 flex">
        <button
          onClick={prevSlide}
          className="flex-1 z-20 bg-transparent"
          aria-label="Slide anterior"
        />
        <button
          onClick={nextSlide}
          className="flex-1 z-20 bg-transparent"
          aria-label="Próximo slide"
        />
      </div>
    </section>
  );
};

export default HeroSection;
