"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { MenuCategory } from "./types";

interface HeaderProps {
  categories?: MenuCategory[];
}

const defaultCategories: MenuCategory[] = [
  {
    id: "1",
    name: "Cuidados para Pele",
    anchor: "cuidados-pele",
  },
  {
    id: "2",
    name: "Perfumaria",
    anchor: "perfumaria",
  },
  {
    id: "3",
    name: "Maquiagem",
    anchor: "maquiagem",
  },
  {
    id: "4",
    name: "Cuidados Capilares",
    anchor: "cuidados-capilares",
  },
];

const Header: React.FC<HeaderProps> = ({ categories = defaultCategories }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (anchor: string) => {
    const element = document.getElementById(anchor);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const toggleMenu = () => {
    console.log("Toggle menu clicked, current state:", isMenuOpen);
    const newMenuState = !isMenuOpen;
    setIsMenuOpen(newMenuState);
    console.log("New menu state:", newMenuState);

    // Menu fechado
  };

  // Bloquear scroll quando menu mobile estiver aberto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup ao desmontar o componente
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-pink-100">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo e Título */}
          <div className="flex items-center space-x-3 min-w-0 flex-1 sm:flex-none">
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
            >
              <div className="flex-shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="Beleza Eudora Belém"
                  width={96}
                  height={48}
                  className="rounded-full shadow-md h-14 w-48 object-contain py-1.5"
                  priority
                />
              </div>
            </button>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-3">
            <button
              onClick={() => scrollToSection("hero")}
              className="relative text-gray-700 hover:text-amber-600 transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-gradient-to-r hover:from-amber-50 hover:to-orange-50 group"
            >
              <span className="relative z-10">Início</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() =>
                  category.anchor && scrollToSection(category.anchor)
                }
                className="relative text-gray-700 hover:text-amber-600 transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-gradient-to-r hover:from-amber-50 hover:to-orange-50 group whitespace-nowrap"
              >
                <span className="relative z-10">{category.name}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </button>
            ))}
          </nav>

          {/* Menu Tablet (md-lg) */}
          <nav className="hidden md:flex lg:hidden items-center space-x-2">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-gray-700 hover:text-amber-600 transition-colors duration-200 text-sm px-3 py-2 rounded-md hover:bg-amber-50"
            >
              Início
            </button>
            <div className="flex items-center space-x-1">
              {categories.slice(0, 2).map((category) => (
                <button
                  key={category.id}
                  onClick={() =>
                    category.anchor && scrollToSection(category.anchor)
                  }
                  className="text-gray-700 hover:text-amber-600 transition-colors duration-200 text-sm px-2 py-1 rounded-md hover:bg-amber-50"
                >
                  {category.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </nav>

          {/* Botão do Menu Mobile */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col justify-center items-center w-12 h-12 rounded-lg bg-gradient-to-r from-amber-100 to-orange-100 hover:from-amber-200 hover:to-orange-200 transition-all duration-300 relative z-[60] shadow-md"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            type="button"
          >
            <span
              className={`block w-6 h-0.5 bg-amber-600 transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-amber-600 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              } mt-1`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-amber-600 transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              } mt-1`}
            ></span>
          </button>
        </div>

        {/* Overlay do Menu Mobile */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/20 bg-opacity-50 z-40 md:hidden"
            onClick={() => {
              setIsMenuOpen(false);
            }}
            aria-hidden="true"
          />
        )}

        {/* Menu Mobile */}
        <div
          className={`md:hidden fixed left-0 right-0 top-16 sm:top-20 bg-gradient-to-b from-white to-amber-50 shadow-2xl border-t border-amber-200 transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "z-50 translate-y-0 opacity-100"
              : "z-[-1] -translate-y-full opacity-0"
          }`}
        >
          <nav className="px-6 py-8 max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="flex flex-col space-y-3">
              {/* Menu Item - Início */}
              <button
                onClick={() => scrollToSection("hero")}
                className="flex items-center text-left text-gray-700 hover:text-amber-600 hover:bg-gradient-to-r hover:from-amber-100 hover:to-orange-100 transition-all duration-300 py-4 px-6 rounded-xl font-semibold shadow-sm border border-amber-100 bg-white group"
              >
                <span className="text-2xl mr-4">🏠</span>
                <div>
                  <div className="font-semibold">Início</div>
                  <div className="text-sm text-gray-500 group-hover:text-amber-500">
                    Página inicial
                  </div>
                </div>
              </button>

              {/* Menu Items - Categorias */}
              {categories.map((category, index) => {
                const icons = ["🧴", "🌸", "💄", "✨"];
                const descriptions = [
                  "Produtos para sua pele",
                  "Fragrâncias exclusivas",
                  "Cores que realçam",
                  "Cuidados capilares",
                ];
                return (
                  <button
                    key={category.id}
                    onClick={() => scrollToSection(category.anchor || "")}
                    className="flex items-center text-left text-gray-700 hover:text-amber-600 hover:bg-gradient-to-r hover:from-amber-100 hover:to-orange-100 transition-all duration-300 py-4 px-6 rounded-xl font-semibold shadow-sm border border-amber-100 bg-white group"
                  >
                    <span className="text-2xl mr-4">{icons[index]}</span>
                    <div>
                      <div className="font-semibold">{category.name}</div>
                      <div className="text-sm text-gray-500 group-hover:text-amber-500">
                        {descriptions[index]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
