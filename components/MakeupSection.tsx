"use client";

import Image from "next/image";
import React, { useState } from "react";
import {
  FaClock,
  FaGem,
  FaHeart,
  FaPalette,
  FaShoppingCart,
  FaStar,
  FaWhatsapp,
} from "react-icons/fa";
import contactData from "../data/contactData.json";
import makeupData from "../data/makeupData.json";
import { MakeupProduct } from "./types";

const MakeupSection: React.FC = () => {
  const { title, subtitle, description, products, categories, tips } =
    makeupData;
  const { contact } = contactData;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const handleWhatsAppContact = (product: unknown) => {
    const typedProduct = product as MakeupProduct;
    const message = `Olá! Tenho interesse no produto de maquiagem: ${typedProduct.name}`;
    const whatsappUrl = `https://wa.me/${
      contact.whatsapp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const getFinishColor = (finish: string) => {
    switch (finish) {
      case "matte":
        return "bg-gray-100 text-gray-700";
      case "acetinado":
        return "bg-pink-100 text-pink-700";
      case "cremoso":
        return "bg-rose-100 text-rose-700";
      default:
        return "bg-purple-100 text-purple-700";
    }
  };

  const getCoverageIcon = (coverage: string) => {
    switch (coverage) {
      case "alta":
      case "máxima":
        return "●●●";
      case "média-alta":
        return "●●○";
      case "média":
        return "●○○";
      default:
        return "●●●";
    }
  };

  return (
    <section
      id="maquiagem"
      className="py-16 bg-gradient-to-br from-pink-50 via-rose-50 to-red-50"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header da Seção */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <FaPalette className="text-lg" />
            Beleza em Cores
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            {title}
          </h2>

          <p className="text-xl text-pink-600 font-medium mb-4">{subtitle}</p>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* Filtros por Categoria */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === "all"
                  ? "bg-pink-500 text-white shadow-md"
                  : "text-pink-500 hover:bg-pink-50"
              }`}
            >
              Todos os Produtos
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? "bg-pink-500 text-white shadow-md"
                    : "text-pink-500 hover:bg-pink-50"
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filteredProducts.map((product) => (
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

                {/* Acabamento */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${getFinishColor(
                      product.finish
                    )}`}
                  >
                    {product.finish.toUpperCase()}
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
                <h4 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                  {product.name}
                </h4>

                {/* Subcategoria */}
                <div className="mb-2">
                  <span className="text-xs text-pink-600 font-semibold bg-pink-50 px-2 py-1 rounded">
                    {product.subcategory}
                  </span>
                </div>

                {/* Descrição */}
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Informações do Produto */}
                <div className="mb-3 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Cobertura:</span>
                    <span className="text-pink-600 font-medium">
                      {getCoverageIcon(product.coverage)} {product.coverage}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Duração:</span>
                    <span className="text-pink-600 font-medium flex items-center gap-1">
                      <FaClock className="text-xs" />
                      {product.duration}
                    </span>
                  </div>
                </div>

                {/* Principais Features */}
                <div className="mb-4">
                  <h5 className="text-xs font-semibold text-gray-700 mb-2">
                    Principais Features:
                  </h5>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <FaGem className="text-pink-400 text-xs" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tons Disponíveis */}
                <div className="mb-4">
                  <h5 className="text-xs font-semibold text-gray-700 mb-2">
                    Tons Disponíveis:
                  </h5>
                  <div className="flex flex-wrap gap-1">
                    {product.shades.slice(0, 3).map((shade, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                      >
                        {shade}
                      </span>
                    ))}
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

                  <button className="w-full border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white py-1 px-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-sm">
                    <FaShoppingCart className="text-xs" />
                    Carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dicas de Maquiagem */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Dicas de Beleza
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tips.map((tip, index) => (
              <div key={index} className="text-center">
                <div className="bg-pink-100 text-pink-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaGem className="text-xl" />
                </div>
                <h4 className="font-bold text-gray-800 mb-2">{tip.title}</h4>
                <p className="text-gray-600 text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-pink-500 to-rose-600 text-white p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Realce Sua Beleza Natural
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Maquiagem de alta qualidade para looks incríveis em qualquer
              ocasião
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() =>
                  window.open(`https://wa.me/${contact.whatsapp}`, "_blank")
                }
                className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-xl" />
                Consultoria de Beleza
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-pink-600 px-8 py-3 rounded-lg font-bold transition-colors">
                Ver Linha Completa
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MakeupSection;
