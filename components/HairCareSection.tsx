"use client";

import Image from "next/image";
import React, { useState } from "react";
import {
  FaClock,
  FaFlask,
  FaHeart,
  FaLeaf,
  FaShoppingCart,
  FaStar,
  FaWhatsapp,
} from "react-icons/fa";
import { FaScissors } from "react-icons/fa6";
import contactData from "../data/contactData.json";
import hairCareData from "../data/hairCareData.json";
import { HairCareProduct } from "./types";

const HairCareSection: React.FC = () => {
  const { title, subtitle, description, products, hairTypes, tips } =
    hairCareData;
  const { contact } = contactData;
  const [selectedHairType, setSelectedHairType] = useState<string>("todos");

  const handleWhatsAppContact = (product: unknown) => {
    const typedProduct = product as HairCareProduct;
    const message = `Olá! Tenho interesse no produto capilar: ${typedProduct.name}`;
    const whatsappUrl = `https://wa.me/${
      contact.whatsapp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const getFilteredProducts = () => {
    if (selectedHairType === "todos") return products;

    return products.filter((product) => {
      const hairTypeMap: Record<string, string[]> = {
        cacheados: ["cacheados", "crespos", "ondulados"],
        lisos: ["ondulados", "rebeldes", "todos os tipos"],
        danificados: [
          "danificados",
          "ressecados",
          "quimicamente tratados",
          "muito danificados",
          "extremamente danificados",
          "quebrados",
          "descoloridos",
          "alisados",
          "porosos",
        ],
      };

      const targetTypes = hairTypeMap[selectedHairType] || [selectedHairType];
      return product.hairType.some((type) => targetTypes.includes(type));
    });
  };

  const filteredProducts = getFilteredProducts();

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "tratamento anti-idade": "bg-purple-100 text-purple-700",
      "cachos e crespos": "bg-pink-100 text-pink-700",
      alisamento: "bg-blue-100 text-blue-700",
      nutrição: "bg-green-100 text-green-700",
      reconstrução: "bg-red-100 text-red-700",
      "pós-química": "bg-orange-100 text-orange-700",
      "SOS capilar": "bg-yellow-100 text-yellow-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  const getLineIcon = (line: string) => {
    const icons: Record<string, string> = {
      cronology: "⏰",
      "liso intenso": "✨",
      "nutri rose": "🌹",
      "nutri acid": "🧪",
      regeneração: "🔄",
      resgate: "🚨",
    };
    return icons[line] || "💫";
  };

  return (
    <section
      id="cuidados-capilares"
      className="py-16 bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header da Seção */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <FaScissors className="text-lg" />
            Cuidados Capilares Profissionais
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            {title}
          </h2>

          <p className="text-xl text-emerald-600 font-medium mb-4">
            {subtitle}
          </p>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* Filtros por Tipo de Cabelo */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full p-2 shadow-lg flex flex-wrap justify-center gap-2">
            {hairTypes.map((hairType) => (
              <button
                key={hairType.id}
                onClick={() => setSelectedHairType(hairType.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-full font-semibold transition-all ${
                  selectedHairType === hairType.id
                    ? "bg-emerald-500 text-white shadow-md"
                    : "text-emerald-500 hover:bg-emerald-50"
                }`}
              >
                <span className="text-lg">{hairType.icon}</span>
                <span className="hidden sm:inline">{hairType.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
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
                  style={{ width: "auto", height: "auto" }}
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

                {/* Categoria */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                      product.category
                    )}`}
                  >
                    {product.category.toUpperCase()}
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
                  <span className="text-lg">{getLineIcon(product.line)}</span>
                  <h4 className="text-lg font-bold text-gray-800 line-clamp-1">
                    {product.name}
                  </h4>
                </div>

                {/* Benefício Principal */}
                <div className="mb-2">
                  <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded">
                    {product.mainBenefit}
                  </span>
                </div>

                {/* Descrição */}
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Tipo de Cabelo */}
                <div className="mb-3">
                  <h5 className="text-xs font-semibold text-gray-700 mb-1">
                    Ideal para:
                  </h5>
                  <div className="flex flex-wrap gap-1">
                    {product.hairType.slice(0, 2).map((type, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Ingredientes Principais */}
                <div className="mb-3">
                  <h5 className="text-xs font-semibold text-gray-700 mb-1">
                    Ingredientes-chave:
                  </h5>
                  <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <FaLeaf className="text-xs" />
                    <span>{product.keyIngredients.slice(0, 2).join(", ")}</span>
                  </div>
                </div>

                {/* Principais Benefícios */}
                <div className="mb-4">
                  <h5 className="text-xs font-semibold text-gray-700 mb-2">
                    Principais Benefícios:
                  </h5>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {product.benefits.slice(0, 3).map((benefit, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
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

                  <button className="w-full border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white py-1 px-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-sm">
                    <FaShoppingCart className="text-xs" />
                    Carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dicas de Cuidados Capilares */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Dicas de Cuidados Capilares
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tips.map((tip, index) => {
              const icons = [FaFlask, FaClock, FaLeaf];
              const IconComponent = icons[index] || FaLeaf;
              return (
                <div key={index} className="text-center">
                  <div className="bg-emerald-100 text-emerald-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-xl" />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{tip.title}</h4>
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Transforme Seus Cabelos com Siàge
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Tecnologia avançada e ingredientes da Amazônia para cabelos
              saudáveis e radiantes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() =>
                  window.open(`https://wa.me/${contact.whatsapp}`, "_blank")
                }
                className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-xl" />
                Diagnóstico Capilar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HairCareSection;
