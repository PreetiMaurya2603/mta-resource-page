import React from 'react';
import logo from '../assets/logo.png';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-white/10 w-full py-16 md:py-24 text-white/90">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-20">
          {/* Brand block */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <img
                alt="MarTechAdda Logo"
                className="h-6 md:h-8 object-contain"
                src={logo}
              />
              <span
                onClick={() => handleLinkClick('home')}
                className="text-[20px] md:text-h3 font-h3 text-white cursor-pointer hover:text-primary transition-colors"
              >
                MarTechAdda
              </span>
            </div>
            <p className="text-white/60 text-[14px] md:text-body mb-6 md:mb-8 max-w-xs leading-relaxed">
              The premier architectural resource for the modern marketing technologist.
            </p>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-lg md:rounded-xl flex items-center justify-center text-white hover:text-primary hover:bg-white/10 transition-all border border-transparent hover:border-primary/20"
                href="#twitter"
                onClick={(e) => { e.preventDefault(); alert('Twitter link'); }}
                aria-label="Twitter"
              >
                <span className="material-symbols-outlined text-[20px] md:text-[24px]">public</span>
              </a>
              <a
                className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-lg md:rounded-xl flex items-center justify-center text-white hover:text-primary hover:bg-white/10 transition-all border border-transparent hover:border-primary/20"
                href="#linkedin"
                onClick={(e) => { e.preventDefault(); alert('LinkedIn link'); }}
                aria-label="LinkedIn"
              >
                <span className="material-symbols-outlined text-[20px] md:text-[24px]">share</span>
              </a>
              <a
                className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-lg md:rounded-xl flex items-center justify-center text-white hover:text-primary hover:bg-white/10 transition-all border border-transparent hover:border-primary/20"
                href="mailto:hello@martechadda.com"
                aria-label="Email"
              >
                <span className="material-symbols-outlined text-[20px] md:text-[24px]">mail</span>
              </a>
            </div>
          </div>

          {/* Links blocks */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12">
            <div>
              <h6 className="font-bold mb-6 md:mb-8 text-white text-[11px] md:text-caption uppercase tracking-widest text-white/50">
                SPONSORS
              </h6>
              <ul className="space-y-3 md:space-y-4">
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    Knowledge Base
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#experts"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('experts'); }}
                  >
                    Experts Directory
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#podcast"
                    onClick={(e) => { e.preventDefault(); alert('Podcasts available soon!'); }}
                  >
                    Podcasts
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-bold mb-6 md:mb-8 text-white text-[11px] md:text-caption uppercase tracking-widest text-white/50">
                DISCIPLINES
              </h6>
              <ul className="space-y-3 md:space-y-4">
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    Strategy
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    AI &amp; ML
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    AdTech
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    Analytics
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h6 className="font-bold mb-6 md:mb-8 text-white text-[11px] md:text-caption uppercase tracking-widest text-white/50">
                RESOURCES
              </h6>
              <ul className="space-y-3 md:space-y-4">
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    Guides
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    Research Papers
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#blog"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}
                  >
                    Market Data
                  </a>
                </li>
                <li>
                  <a
                    className="text-white/60 hover:text-[#F47C3C] transition-colors text-[14px] md:text-body"
                    href="#sitemap"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}
                  >
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="pt-8 md:pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
          <p className="text-white/40 text-[10px] md:text-caption">
            © 2026 MarTechAdda. All rights reserved. Knowledge Architecture for Marketing Professionals.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a
              className="text-white/40 hover:text-primary text-[10px] md:text-caption transition-colors"
              href="#privacy"
              onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}
            >
              Privacy Policy
            </a>
            <a
              className="text-white/40 hover:text-primary text-[10px] md:text-caption transition-colors"
              href="#terms"
              onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}
            >
              Terms of Service
            </a>
            <a
              className="text-white/40 hover:text-primary text-[10px] md:text-caption transition-colors"
              href="#cookies"
              onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
