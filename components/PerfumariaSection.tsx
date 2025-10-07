"use client";

import Image from "next/image";
import React, { useState } from "react";
import { FaMars, FaShoppingCart, FaVenus } from "react-icons/fa";
import {
  FaHeart,
  FaSprayCanSparkles,
  FaStar,
  FaWhatsapp,
} from "react-icons/fa6";
import contactData from "../data/contactData.json";
import perfumariaData from "../data/perfumariaData.json";
import { Perfume } from "./types";

const PerfumariaSection: React.FC = () => {
  const { title, subtitle, description, sections } = perfumariaData;
  const { contact } = contactData;
  const [activeTab, setActiveTab] = useState<"feminino" | "masculino">(
    "feminino"
  );

  const handleWhatsAppContact = (product: unknown) => {
    const typedProduct = product as Perfume;
    const message = `Olá! Tenho interesse no perfume: ${typedProduct.name}`;
    const whatsappUrl = `https://wa.me/${
      contact.whatsapp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const currentSection = sections[activeTab];

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case "suave":
        return "bg-green-100 text-green-700";
      case "moderada":
        return "bg-yellow-100 text-yellow-700";
      case "intensa":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "floral":
        return "🌸";
      case "oriental":
        return "🌟";
      case "fresh":
        return "🌿";
      case "amadeirado":
        return "🌳";
      case "frutal-amadeirado":
        return "🍃";
      case "floral-frutal":
        return "🌺";
      default:
        return "✨";
    }
  };

  return (
    <section
      id="perfumaria"
      className="py-16 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header da Seção */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <FaSprayCanSparkles className="text-lg" />
            Fragrâncias Exclusivas
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            {title}
          </h2>

          <p className="text-xl text-purple-600 font-medium mb-4">{subtitle}</p>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* Tabs para Feminino/Masculino */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <button
              onClick={() => setActiveTab("feminino")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === "feminino"
                  ? "bg-pink-500 text-white shadow-md"
                  : "text-pink-500 hover:bg-pink-50"
              }`}
            >
              <FaVenus className="text-lg" />
              Feminino
            </button>
            <button
              onClick={() => setActiveTab("masculino")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === "masculino"
                  ? "bg-blue-500 text-white shadow-md"
                  : "text-blue-500 hover:bg-blue-50"
              }`}
            >
              <FaMars className="text-lg" />
              Masculino
            </button>
          </div>
        </div>

        {/* Header da Seção Ativa */}
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-gray-800 mb-2">
            {currentSection.title}
          </h3>
          <p className="text-lg text-gray-600">{currentSection.subtitle}</p>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentSection.products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Container da Imagem */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={300}
                  height={256}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      NOVO
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <FaStar className="text-xs" />
                      BEST SELLER
                    </span>
                  )}
                </div>

                {/* Intensidade */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${getIntensityColor(
                      product.intensity
                    )}`}
                  >
                    {product.intensity.toUpperCase()}
                  </span>
                </div>

                {/* Botão de Favoritar */}
                <button className="absolute bottom-4 right-4 bg-white/80 hover:bg-white text-rose-500 p-2 rounded-full transition-all">
                  <FaHeart className="text-lg" />
                </button>
              </div>

              {/* Conteúdo do Card */}
              <div className="p-4">
                {/* Nome do Produto */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">
                    {getCategoryIcon(product.category)}
                  </span>
                  <h4 className="text-lg font-bold text-gray-800 line-clamp-1">
                    {product.name}
                  </h4>
                </div>

                {/* Descrição */}
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Ocasião de Uso */}
                <div className="mb-3">
                  <span className="text-xs text-purple-600 font-semibold bg-purple-50 px-2 py-1 rounded">
                    {product.occasion}
                  </span>
                </div>

                {/* Notas Olfativas */}
                <div className="mb-4">
                  <h5 className="text-xs font-semibold text-gray-700 mb-2">
                    Principais Notas:
                  </h5>
                  <div className="space-y-1">
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Saída:</span>{" "}
                      {product.notes.top.slice(0, 2).join(", ")}
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Corpo:</span>{" "}
                      {product.notes.heart.slice(0, 2).join(", ")}
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Fundo:</span>{" "}
                      {product.notes.base.slice(0, 2).join(", ")}
                    </div>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleWhatsAppContact(product)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <FaWhatsapp className="text-sm" />
                    WhatsApp
                  </button>

                  <button className="w-full border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white py-1 px-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-sm">
                    <FaShoppingCart className="text-xs" />
                    Carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Final */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Encontre Sua Fragrância Perfeita
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Perfumes únicos que marcam sua personalidade e despertam seus
              sentidos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() =>
                  window.open(`https://wa.me/${contact.whatsapp}`, "_blank")
                }
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-xl" />
                Consultoria Personalizada
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-bold transition-colors">
                Ver Toda Coleção
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerfumariaSection;
