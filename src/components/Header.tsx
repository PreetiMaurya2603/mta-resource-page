import React, { useState } from 'react';
import logo from '../assets/logo.png';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'blog', label: 'Blog' },
    { id: 'experts', label: 'Experts' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-outline-variant h-16 md:h-20">
        <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-full">
          {/* Logo Section */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2 md:gap-3 cursor-pointer group"
          >
            <img
              alt="MarTechAdda Logo"
              className="h-6 md:h-10 object-contain transition-transform group-hover:scale-105"
              src={logo}
            />
            <span className="text-h3 font-h3 text-on-background tracking-tight text-[18px] md:text-h3">
              MarTechAdda
            </span>
          </a>

          {/* Desktop Navigation Hidden, always use Hamburger for exact mockup design */}
          <div className="hidden">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id || (link.id === 'blog' && currentPage === 'blog-post');
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`text-body font-medium transition-colors hover:text-primary ${
                    isActive ? 'text-primary' : 'text-on-background'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action buttons (hamburger) - visible on all screens */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-on-background hover:text-primary transition-colors flex items-center justify-center p-1 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-[28px] md:text-[32px]">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer menu - works on all screens */}
      <div
        className={`fixed inset-y-0 right-0 w-80 max-w-[85vw] bg-background border-l border-outline-variant z-50 transform transition-transform duration-300 flex flex-col pt-24 px-8 gap-6 shadow-2xl ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-5 right-5 text-on-background hover:text-primary transition-colors p-1 cursor-pointer"
          aria-label="Close Menu"
        >
          <span className="material-symbols-outlined text-[28px]">close</span>
        </button>
        <div className="flex flex-col gap-4 mt-4">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id || (link.id === 'blog' && currentPage === 'blog-post');
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`text-xl font-bold tracking-wide transition-colors hover:text-primary py-3 border-b border-outline-variant/30 ${
                  isActive ? 'text-primary' : 'text-on-background'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <button
          onClick={() => handleLinkClick('contact')}
          className="bg-primary text-white w-full py-4 rounded-xl text-body font-bold hover:bg-primary/95 transition-all shadow-md mt-6 cursor-pointer"
        >
          Subscribe
        </button>
      </div>

      {/* Drawer Overlay - active on all screens */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-45"
        />
      )}
    </>
  );
};
