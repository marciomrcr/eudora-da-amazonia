"use client";

import Image from "next/image";
import React from "react";
import {
  FaGem,
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaWhatsapp,
} from "react-icons/fa";
import contactData from "../data/contactData.json";
import skincareData from "../data/skincareData.json";
import { SkincareProduct } from "./types";

const SkincareSection: React.FC = () => {
  const { title, subtitle, description, products } = skincareData;
  const { contact } = contactData;

  const handleWhatsAppContact = (product: unknown) => {
    const typedProduct = product as SkincareProduct;
    const message = `Olá! Tenho interesse no produto: ${typedProduct.name}`;
    const whatsappUrl = `https://wa.me/${
      contact.whatsapp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="cuidados-pele"
      className="py-16 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header da Seção */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <FaGem className="text-lg" />
            Cuidados Profissionais
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            {title}
          </h2>

          <p className="text-xl text-rose-600 font-medium mb-4">{subtitle}</p>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Container da Imagem */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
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

                {/* Botão de Favoritar */}
                <button className="absolute top-4 right-4 bg-white/80 hover:bg-white text-rose-500 p-2 rounded-full transition-all">
                  <FaHeart className="text-lg" />
                </button>
              </div>

              {/* Conteúdo do Card */}
              <div className="p-6">
                {/* Nome do Produto */}
                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Descrição */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {product.description}
                </p>

                {/* Benefícios */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">
                    Principais Benefícios:
                  </h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {product.benefits.slice(0, 3).map((benefit, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-rose-400 rounded-full"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botões de Ação */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleWhatsAppContact(product)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp className="text-lg" />
                    Comprar via WhatsApp
                  </button>

                  <button className="w-full border-2 border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                    <FaShoppingCart className="text-sm" />
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Final */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-rose-500 to-pink-600 text-white p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Transforme Sua Rotina de Cuidados
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Produtos profissionais com resultados comprovados para todos os
              tipos de pele
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() =>
                  window.open(`https://wa.me/${contact.whatsapp}`, "_blank")
                }
                className="bg-white text-rose-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-xl" />
                Fale Conosco
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-rose-600 px-8 py-3 rounded-lg font-bold transition-colors">
                Ver Todos os Produtos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkincareSection;
