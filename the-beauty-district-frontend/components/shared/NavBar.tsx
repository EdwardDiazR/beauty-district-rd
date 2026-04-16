"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Navegación enfocada a categorías de producto
  const navLinks = [
    { name: "Rostro", href: "#" },
    { name: "Ojos", href: "#" },
    { name: "Labios", href: "#" },
    { name: "Skincare", href: "#" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between min-h-20 max-h-30">
          
          {/* Buscador - Visible en Desktop */}
          <div className="hidden lg:flex flex-1 items-center">
            <button className="text-gray-400 hover:text-black transition-colors">
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Logo Central (Efecto minimalista y unisex) */}
          <div className="flex-shrink-0 flex justify-center flex-1">
            <Link href="/" className="group flex flex-col items-center md:items-left">
              <span className="sm:text-lg lg:text-2xl font-light tracking-[0.3em] uppercase text-gray-900 group-hover:opacity-70 transition-opacity">
                The Beauty District
              </span>
              <span className="lg:text-[10px] tracking-[0.1em] text-gray-500 uppercase mt-1 sm: hidden">
                Beauty & Maquillaje
              </span>
            </Link>
          </div>

          {/* Iconos de Acción */}
          <div className="flex items-center justify-end flex-1 gap-5">
            <Link href="#" className="hidden sm:block text-gray-500 hover:text-black">
              <User className="w-5 h-5" strokeWidth={1.5} />
            </Link>
            <Link href="#" className="relative text-gray-500 hover:text-black">
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-500 hover:text-black"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Categories (Debajo del logo para look editorial)
        <div className="hidden lg:flex justify-center pb-4 space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-500 hover:text-black text-xs font-medium uppercase tracking-widest transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div> */}
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white h-screen absolute top-0 left-0 w-full z-[60] px-8 pt-20 animate-in slide-in-from-right duration-300">
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-8 text-gray-400"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-light text-gray-900 border-b border-gray-100 pb-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-10 flex gap-6">
              <Link href="#" className="text-sm font-bold uppercase tracking-widest border-b-2 border-black">
                Cuenta
              </Link>
              <Link href="#" className="text-sm font-bold uppercase tracking-widest text-gray-400">
                Ayuda
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;