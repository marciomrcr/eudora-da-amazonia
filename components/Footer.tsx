"use client";

import Image from "next/image";
import React from "react";
import { FaHeart, FaInstagram, FaWhatsapp } from "react-icons/fa";
import contactData from "../data/contactData.json";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

const Footer: React.FC = () => {
  const { contact, socialMedia } = contactData;
  const { scrollToSection } = useSmoothScroll();
  const currentYear = new Date().getFullYear();

  const menuSections = [
    { name: "Início", href: "#hero" },
    { name: "Cuidados para Pele", href: "#cuidados-pele" },
    { name: "Perfumaria", href: "#perfumaria" },
    { name: "Maquiagem", href: "#maquiagem" },
    { name: "Cuidados Capilares", href: "#cuidados-capilares" },
    { name: "Contato", href: "#contato" },
  ];

  const handleSmoothScroll = (href: string) => {
    scrollToSection(href);
  };

  const handleSocialClick = (url: string) => {
    window.open(url, "_blank");
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${contact.whatsapp}`, "_blank");
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpg"
                alt="Beleza Eudora Belém"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <h3 className="text-xl font-bold">Beleza Eudora Belém</h3>
                <p className="text-gray-400 text-sm">Beleza que Inspira</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Descubra a linha completa Eudora do Boticário com produtos de
              beleza únicos, inspirados na riqueza da Amazônia brasileira.
              Cuidados profissionais para realçar sua beleza natural.
            </p>

            {/* Redes Sociais */}
            <div className="flex gap-3">
              <button
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-colors"
                title="WhatsApp"
              >
                <FaWhatsapp className="text-lg" />
              </button>
              {socialMedia
                .filter(
                  (social) => social.primary && social.platform === "Instagram"
                )
                .map((social) => (
                  <button
                    key={social.platform}
                    onClick={() => handleSocialClick(social.url)}
                    className="hover:scale-110 transition-transform p-3 rounded-full"
                    style={{ backgroundColor: social.color }}
                    title={social.platform}
                  >
                    <FaInstagram className="text-lg text-white" />
                  </button>
                ))}
            </div>
          </div>

          {/* Menu de Navegação */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              {menuSections.map((section, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleSmoothScroll(section.href)}
                    className="text-gray-300 hover:text-white transition-colors text-sm block w-full text-left"
                  >
                    {section.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Informações de Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <div className="text-gray-300">
                <p className="font-medium text-white">WhatsApp</p>
                <p>{contact.phone}</p>
              </div>
              <div className="text-gray-300">
                <p className="font-medium text-white">E-mail</p>
                <p>{contact.email}</p>
              </div>
              <div className="text-gray-300">
                <p className="font-medium text-white">Endereço</p>
                <p>
                  {contact.address.city}, {contact.address.state}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p className="flex items-center gap-1">
                © {currentYear} Beleza Eudora Belém. Feito com
                <FaHeart className="text-red-500 text-xs" />
                em Belém, PA
              </p>
            </div>

            {/* Links Legais */}
            <div className="flex gap-4 text-sm">
              <button className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
