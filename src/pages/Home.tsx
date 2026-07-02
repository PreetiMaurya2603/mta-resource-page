import React, { useState, useEffect } from 'react';
import type { NavigationExtra } from '../types/navigation';

interface HomeProps {
  onNavigate: (page: string, extra?: NavigationExtra) => void;
}

const carouselImages = [
  {
    src: "https://lh3.googleusercontent.com/aida/AP1WRLuE536czqF5-NBAt0VmjVoBMNQBMEXasRJSXlaqbaraxdW_OsybbYOLb7UbQldJAWrFevKq4f_P4A__sL4nHDA9_Bqaik_V2xm9Kh821YERgSV5bBFsqbKhdEhhTvpf2BpwlunM4sDuZUNQe_bXwQN5HGGwGAk7oFRXOPXRRDZBQMptRH61_JaHbmLj1i4T8pTRclIDxn9feLDtuZNV67VG0U1uQ3_cBz6EDfqJTC5YI4SF3Q43auGbDMA",
    alt: "Advanced Marketing Technology Visualization"
  },
  {
    src: "https://lh3.googleusercontent.com/aida/AP1WRLubsduHmxDutX1yn5fPuPR4hXWBG-znLXNCVUhtNURwHP6BLDVuJ76yis9GlLO0-stglU62PtJr9kXICP3Tc_j9_vQxEjne4RibHrdHaV7KrPKDzYl4YkZeDLpdZpNpHSmQuuMnd6RrZqGRUWYFvV6UUQFPD5VH3R4msRwK0C4zRkl9tBx3duSc4_TsUH7HrRK04QVWjOUvjMCx9CygdcdEKaivXbTS5NUYXQcufVgDZ86fvU23w9att70",
    alt: "Digital Strategy and Data Analytics"
  },
  {
    src: "https://lh3.googleusercontent.com/aida/AP1WRLvw5YvPfr9wozY3vRIdsJbQ0EXXhKXaMTEnfRMhzEyZj1lkupYkQnqbx8dTDprdCszNI-J6ItMa8lK6-TGLYEQxa8Al3R3KyU-QVOMqj_b_ePhoqYKO5FMDGBcqs2kRdX59ODLk16nPch1OYMyLks4pgvg0oXXCzQ0Fqdyd8kxQFRJ8I3EolLwpeREz3Xbzc_zhZMEafz-Iv4y7jbCJ97DIZ9tgiCxrk7-C1Yc-7i78ABPPQC4XyYt1Y4w",
    alt: "Modern MarTech Infrastructure"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS8yp5Y8wpX5PLPGFAAoMeoSnbqtsJlyr1j9jINRrTfn3jlh6FmYL2n1Dk3ftUMgJ7cX1FEd_M8OeG2DyRnPWk09txSwlDq2W7BqtyNaXst1fhtyZ4CH5wOvq_FeF1AIUJ2Fy0QFI215Or5iKZFseDs-HXloFV5mEfeL3i1uInOlTb3bYzWau_sjCHeF5cdMC9J7rz1wK6LDS22y1yVSWkeiYGI3vkPxC2CQV13E5I5LuCQwpya1BBf1i5MrfRp57ngVO-XzPpT7U",
    alt: "Strategic Marketing Collaboration"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8TYsdbDqhmiQxAH_QZgLQ6D-D4MEeVtir-UqmCnI7FPxEpMkMV4OEpOiWavHSGzb1IzLVmrUNx9mTY5tQHzZbwDOI-ESHykP8xHcKTOE_40ZLWLWRxkiUvSkExoAQpzKScNpO2cTwcOfpeJIvl_jjYWOStM7e4aUnh36bECA0S2hWJD7kWapJIEa-oNvrtHaROC3YMHjZSTeVyuSmsONpAhLjlrpo3Yhh6OOE6uQljxXcgim2x5GUrvz3UVayWteZAAlfi2B8ay4",
    alt: "Knowledge Architecture Planning"
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const nodes = document.querySelectorAll('.reveal-node');
    nodes.forEach((node) => revealObserver.observe(node));

    return () => {
      nodes.forEach((node) => revealObserver.unobserve(node));
    };
  }, []);

  const handleArticleClick = (slug: string) => {
    onNavigate('blog-post', { slug });
  };

  const handleCategoryClick = (category: string) => {
    onNavigate('blog', { category });
  };

  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 md:py-32 bg-gradient-to-br from-[#1F1B1B] via-[#35252B] to-[#2D1F25]">
        {/* Carousel Background Images with low opacity */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === activeSlide ? 'opacity-25' : 'opacity-0'
              }`}
            >
              <img
                alt={image.alt}
                className="w-full h-full object-cover"
                src={image.src}
              />
            </div>
          ))}
          {/* Overlay to blend the images into the dark gradient */}
          <div className="absolute inset-0 bg-[#1F1B1B]/40"></div>
        </div>

        {/* Glow effects */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 md:w-96 md:h-96 bg-[#F47C3C]/10 rounded-full blur-[80px] md:blur-[120px] z-10"></div>
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 md:w-96 md:h-96 bg-[#006b58]/10 rounded-full blur-[80px] md:blur-[120px] z-10"></div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-20 flex flex-col items-center w-full">
          <div className="bg-[#2D2828]/80 backdrop-blur-lg border border-white/10 p-8 sm:p-12 md:p-20 rounded-3xl shadow-2xl max-w-5xl w-full text-center">
            <div className="flex justify-center mb-6 md:mb-8">
              <span className="bg-white/5 border border-white/10 px-4 py-1.5 md:px-6 md:py-2 rounded-full text-[11px] md:text-caption font-bold text-white tracking-[0.25em] uppercase">
                KNOWLEDGE ARCHITECTURE
              </span>
            </div>
            <h1 className="text-[32px] sm:text-[44px] md:text-[68px] font-h1 text-white mb-6 md:mb-8 leading-tight font-bold tracking-tight">
              Strategic <span className="text-[#F47C3C]">Knowledge</span> &amp; Marketing <span className="text-[#F47C3C]">Insights</span>
            </h1>
            <p className="text-white/80 text-[14px] sm:text-[16px] md:text-[20px] font-body max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed px-2 md:px-0 font-medium">
              The definitive repository for marketing technology insights. Discover deep-dives, market reports, and strategic frameworks engineered for professional growth.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => onNavigate('experts')}
                className="bg-[#008C75] text-white px-8 py-3.5 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-bold hover:bg-[#007A67] transition-all hover:scale-105 active:scale-95 shadow-xl shadow-teal-900/30 text-[16px] md:text-[18px] cursor-pointer"
              >
                Browse Experts
              </button>
            </div>
          </div>
        </div>

        {/* Smooth Transition Bottom Curved Shape */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20">
          <svg className="relative block w-full h-[40px] md:h-[110px]" data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path className="fill-background" d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z"></path>
          </svg>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="reveal-node relative py-16 md:py-32 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-16 gap-4">
            <div>
              <h2 className="text-[32px] md:text-h1 font-h1 mb-2 md:mb-4 font-bold tracking-tight text-on-background">Featured Intelligence</h2>
              <div className="w-16 md:w-20 h-1 md:h-1.5 bg-primary rounded-full"></div>
            </div>
            <a
              onClick={(e) => { e.preventDefault(); handleCategoryClick('Featured'); }}
              className="text-primary font-bold flex items-center hover:translate-x-2 transition-transform text-[14px] md:text-body cursor-pointer"
              href="#view-all"
            >
              View All <span className="material-symbols-outlined ml-2 text-[20px]">arrow_forward</span>
            </a>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-gutter items-stretch">
            {/* Main Featured */}
            <div
              onClick={() => handleArticleClick('martech-stack-audits')}
              className="lg:col-span-7 group cursor-pointer lg:pr-4"
            >
              <div className="bg-white border border-outline-variant rounded-xl md:rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-500 hover:shadow-2xl">
                <div className="relative h-full flex flex-col min-h-[350px] md:min-h-[450px]">
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      alt="MarTech Stack Audits"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      src="https://lh3.googleusercontent.com/aida/AP1WRLvZ5zSODy4fEZmTYxos6_PnWEAjTEoVEh_M7ZV7yMVeCyGLykGfRP3txx0JLqaXGAWzv3WRiQ9ShzdyqT9i2lTTF4V12YavRRVI2bQCmUwWJI-4-1cSZT_VXdRZOBUe9ON_ib5JwzWGdE6NvApbaoeiZdYnxElZZSp3q88ipGLrBnA_2j9J7KH8ebCIJnv8S30-w1W8j-Cc0IrKJk_re7DDxiOWGaI1TS8XtR7HE5BtLOr0jrUMswG6b2o"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100 transition-opacity"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full z-20">
                    <div className="mb-3 md:mb-4">
                      <span className="bg-primary text-white text-[10px] md:text-caption font-bold px-3 py-1 md:px-4 md:py-1.5 rounded-full shadow-md">
                        STRATEGY
                      </span>
                    </div>
                    <span className="text-white/80 text-[10px] md:text-caption mb-2 md:mb-3 block uppercase tracking-widest">
                      NOVEMBER 12, 2026
                    </span>
                    <h3 className="text-[24px] md:text-[40px] font-h3 mb-3 md:mb-4 text-white leading-tight font-bold">
                      The Definitive Guide to MarTech Stack Audits
                    </h3>
                    <p className="text-white/90 mb-4 md:mb-6 text-[14px] md:text-[20px] leading-relaxed line-clamp-2 max-w-2xl">
                      A comprehensive framework for identifying technical debt and optimizing your marketing infrastructure for the next fiscal year.
                    </p>
                    <div className="flex items-center text-white font-bold group/link">
                      <span className="text-[16px] md:text-[20px]">Read Full Analysis</span>
                      <span className="material-symbols-outlined ml-2 md:ml-3 text-[20px] md:text-[24px] group-hover/link:translate-x-2 transition-transform">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Featured */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 md:gap-8">
              <div
                onClick={() => handleArticleClick('customer-data-platforms-new-core')}
                className="bg-white border border-[#E7DDD2] rounded-3xl p-6 md:p-8 group cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary/30 flex flex-col justify-between"
              >
                <div>
                  <span className="bg-[#EBF5FF] text-[#0068B5] text-[11px] md:text-caption font-bold px-3 py-1 rounded-lg mb-4 inline-block tracking-wider">
                    DATA
                  </span>
                  <h4 className="text-[20px] md:text-[28px] font-h3 mb-3 md:mb-4 group-hover:text-primary transition-colors font-bold leading-tight text-[#1e1b17]">
                    Customer Data Platforms: The New Core
                  </h4>
                  <p className="text-on-surface-variant text-[14px] md:text-[16px] line-clamp-2 leading-relaxed">
                    How modern CDPs are evolving from simple storage to real-time orchestration engines for the entire enterprise.
                  </p>
                </div>
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-outline-variant/30 flex justify-between items-center">
                  <span className="text-on-surface-variant text-[11px] md:text-caption font-semibold tracking-wider">
                    NOVEMBER 10, 2026
                  </span>
                  <span className="material-symbols-outlined text-primary bg-primary/5 p-2 rounded-full opacity-100 transition-all scale-90 md:scale-100 group-hover:scale-110">
                    arrow_outward
                  </span>
                </div>
              </div>

              <div
                onClick={() => handleArticleClick('ai-driven-personalization-scale')}
                className="bg-white border border-[#E7DDD2] rounded-3xl p-6 md:p-8 group cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary/30 flex flex-col justify-between"
              >
                <div>
                  <span className="bg-[#F3E8FF] text-[#7E22CE] text-[11px] md:text-caption font-bold px-3 py-1 rounded-lg mb-4 inline-block tracking-wider">
                    AI &amp; ML
                  </span>
                  <h4 className="text-[20px] md:text-[28px] font-h3 mb-3 md:mb-4 group-hover:text-primary transition-colors font-bold leading-tight text-[#1e1b17]">
                    AI-Driven Personalization at Scale
                  </h4>
                  <p className="text-on-surface-variant text-[14px] md:text-[16px] line-clamp-2 leading-relaxed">
                    Implementing machine learning models that deliver hyper-relevant experiences across millions of unique customer touchpoints.
                  </p>
                </div>
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-outline-variant/30 flex justify-between items-center">
                  <span className="text-on-surface-variant text-[11px] md:text-caption font-semibold tracking-wider">
                    NOVEMBER 08, 2026
                  </span>
                  <span className="material-symbols-outlined text-primary bg-primary/5 p-2 rounded-full opacity-100 transition-all scale-90 md:scale-100 group-hover:scale-110">
                    arrow_outward
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore by Discipline */}
      <section className="reveal-node relative py-16 md:py-32 bg-[#F3EDE6] z-0">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative">
          <div className="text-center mb-10 md:mb-20">
            <span className="text-[#F47C3C] font-bold uppercase tracking-[0.2em] text-[11px] md:text-caption mb-2 md:mb-4 block">DOMAINS</span>
            <h2 className="text-[32px] md:text-h1 font-h1 mb-4 md:mb-6 font-bold tracking-tight text-on-background">Explore by Discipline</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto text-[14px] md:text-body leading-relaxed px-4">
              Navigate our curated knowledge base through specialized architectural domains tailored for the modern technologist.
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-x-visible no-scrollbar pb-4 md:pb-0 px-margin-mobile md:px-0 -mx-margin-mobile md:mx-0">
            {/* Card 1 */}
            <div
              onClick={() => handleCategoryClick('Marketing')}
              className="discipline-card min-w-[220px] md:min-w-0 flex-shrink-0 bg-white rounded-3xl p-6 md:p-10 border border-[#E7DDD2] flex flex-col items-center text-center group hover:border-[#F47C3C] transition-all duration-500 cursor-pointer hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFF3EB] rounded-2xl flex items-center justify-center mb-4 md:mb-8 group-hover:bg-[#FFF3EB]/85 transition-colors duration-500">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] group-hover:scale-110 transition-transform" style={{ color: '#F47C3C' }}>
                  campaign
                </span>
              </div>
              <h5 className="font-bold mb-2 md:mb-3 text-[18px] md:text-h3 text-[#1e1b17]">Marketing</h5>
              <p className="text-on-surface-variant text-[12px] md:text-caption">Traditional &amp; Digital</p>
            </div>

            {/* Card 2 */}
            <div
              onClick={() => handleCategoryClick('AI')}
              className="discipline-card min-w-[220px] md:min-w-0 flex-shrink-0 bg-white rounded-3xl p-6 md:p-10 border border-[#E7DDD2] flex flex-col items-center text-center group hover:border-[#F47C3C] transition-all duration-500 cursor-pointer hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFF3EB] rounded-2xl flex items-center justify-center mb-4 md:mb-8 group-hover:bg-[#FFF3EB]/85 transition-colors duration-500">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] group-hover:scale-110 transition-transform" style={{ color: '#F47C3C' }}>
                  smart_toy
                </span>
              </div>
              <h5 className="font-bold mb-2 md:mb-3 text-[18px] md:text-h3 text-[#1e1b17]">AI</h5>
              <p className="text-on-surface-variant text-[12px] md:text-caption">Automation &amp; Intelligence</p>
            </div>

            {/* Card 3 */}
            <div
              onClick={() => handleCategoryClick('Technology')}
              className="discipline-card min-w-[220px] md:min-w-0 flex-shrink-0 bg-white rounded-3xl p-6 md:p-10 border border-[#E7DDD2] flex flex-col items-center text-center group hover:border-[#F47C3C] transition-all duration-500 cursor-pointer hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFF3EB] rounded-2xl flex items-center justify-center mb-4 md:mb-8 group-hover:bg-[#FFF3EB]/85 transition-colors duration-500">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] group-hover:scale-110 transition-transform" style={{ color: '#F47C3C' }}>
                  developer_board
                </span>
              </div>
              <h5 className="font-bold mb-2 md:mb-3 text-[18px] md:text-h3 text-[#1e1b17]">Technology</h5>
              <p className="text-on-surface-variant text-[12px] md:text-caption">Stack Integration</p>
            </div>

            {/* Card 4 */}
            <div
              onClick={() => handleCategoryClick('Analytics')}
              className="discipline-card min-w-[220px] md:min-w-0 flex-shrink-0 bg-white rounded-3xl p-6 md:p-10 border border-[#E7DDD2] flex flex-col items-center text-center group hover:border-[#F47C3C] transition-all duration-500 cursor-pointer hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFF3EB] rounded-2xl flex items-center justify-center mb-4 md:mb-8 group-hover:bg-[#FFF3EB]/85 transition-colors duration-500">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] group-hover:scale-110 transition-transform" style={{ color: '#F47C3C' }}>
                  analytics
                </span>
              </div>
              <h5 className="font-bold mb-2 md:mb-3 text-[18px] md:text-h3 text-[#1e1b17]">Analytics</h5>
              <p className="text-on-surface-variant text-[12px] md:text-caption">Measurement &amp; Attribution</p>
            </div>
          </div>

        </div>
      </section>

      {/* Latest Technical Articles */}
      <section className="reveal-node relative py-16 md:py-40 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop bg-background">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-20 gap-6">
          <div>
            <h2 className="text-[32px] md:text-h1 font-h1 text-left font-bold tracking-tight text-on-background">Latest Technical Articles</h2>
            <p className="text-on-surface-variant mt-2 text-left text-[14px] md:text-body">Deep technical dives published weekly by industry experts.</p>
          </div>
          <button
            onClick={() => handleCategoryClick('All')}
            className="text-[14px] md:text-body border border-outline-variant px-5 py-2.5 md:px-6 md:py-3 rounded-lg md:rounded-xl hover:bg-surface-container-low transition-all font-medium flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">filter_list</span> Filter by Date
          </button>
        </div>

        <div className="space-y-12 md:space-y-24">
          {/* Article 1 */}
          <article
            onClick={() => handleArticleClick('role-of-media-modern-marketing')}
            className="stagger-item grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center group cursor-pointer"
          >
            <div className="md:col-span-5 aspect-[16/9] md:aspect-[4/3] rounded-3xl overflow-hidden border border-[#E7DDD2] shadow-lg group-hover:shadow-primary/10 transition-all">
              <img
                alt="The Role of Media"
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpDgiaPXCKRjgoS8OrR-bCxREmqFW_FHYpn9SNueNM96Dy9O7TnsOfMVUrH0hLfRSrMYLx4m6STSabRgzfkXJ8sEmxPYha7Sk4k541V_5l5lcjwzqg-BClX14zjyEphfXD2Vur97_SgAQfzV9j2GuPYBqQvkflHYXXisIpTyjCNTJK7n_rkvxx3EgKARVu4xP2cx9jBsD6sRbZAvOC5V9CL4RxpJYQcaf0tyLQw86LC61oziBSSGbg8yB-QL2-54hs0Kw5kjbwH_c"
              />
            </div>
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-5">
                <span className="text-[11px] md:text-caption font-bold text-[#F47C3C] bg-[#FFF3EB] px-3.5 py-1 rounded-full uppercase tracking-wider">
                  ANALYTICS
                </span>
                <span className="text-on-surface-variant text-[11px] md:text-caption flex items-center gap-1.5 font-medium">
                  <span className="material-symbols-outlined text-[15px]">calendar_today</span> Nov 02, 2026 • 8 min read
                </span>
              </div>
              <h3 className="font-h3 mb-3 md:mb-5 group-hover:text-primary transition-colors leading-tight font-bold text-[22px] md:text-[34px] text-[#1e1b17]">
                The Role of Media in Modern Marketing
              </h3>
              <p className="text-on-surface-variant mb-6 md:mb-8 leading-relaxed text-[15px] md:text-[18px]">
                As third-party cookies phase out, server-side implementations have moved from 'best practice' to 'business critical'.
              </p>
              <div className="flex items-center gap-3 p-3 bg-[#F3EDE6]/60 border border-[#E7DDD2]/40 rounded-2xl w-fit pr-6">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-[14px]">JD</div>
                <div>
                  <p className="font-bold leading-none text-[15px] text-[#1e1b17]">Jason Dhillon</p>
                  <p className="text-[11px] text-on-surface-variant mt-1.5 font-medium">Head of Engineering</p>
                </div>
              </div>
            </div>
          </article>

          {/* Article 2 */}
          <article
            onClick={() => handleArticleClick('startups-brand-visibility')}
            className="stagger-item grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center group cursor-pointer"
          >
            <div className="md:col-span-5 md:order-2 aspect-[16/9] md:aspect-[4/3] rounded-3xl overflow-hidden border border-[#E7DDD2] shadow-lg group-hover:shadow-primary/10 transition-all">
              <img
                alt="Startups Brand Visibility"
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAah3s-xg4xklChopAAzWrUpJvUUSRCaXnqDLo_wOFuV3imJtjP-VBLOtjuoHOcGPKhBsNNG_qvHdgg0lb5lyFBr8fOt0ILeZBZo4pX9QUqfSGP0vJ138XqvDSJc5Mxasj7ziZvRB1OrtsnR_vIswux0bkbTu9tg-YOLc_PU_2tQRjA1ODHyEWGSjFPCI_AWLvPQQYwLI_d9q_jr5WeBrNOIOrcPHwJKkdA4SUVpZBLhlKVdUO2ZN1NzaDJ4yfzTTUG3QfDAXPUUWE"
              />
            </div>
            <div className="md:col-span-7 md:order-1">
              <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-5">
                <span className="text-[11px] md:text-caption font-bold text-[#F47C3C] bg-[#FFF3EB] px-3.5 py-1 rounded-full uppercase tracking-wider">
                  BRANDING
                </span>
                <span className="text-on-surface-variant text-[11px] md:text-caption flex items-center gap-1.5 font-medium">
                  <span className="material-symbols-outlined text-[15px]">calendar_today</span> Oct 28, 2026 • 12 min read
                </span>
              </div>
              <h3 className="font-h3 mb-3 md:mb-5 group-hover:text-primary transition-colors leading-tight font-bold text-[22px] md:text-[34px] text-[#1e1b17]">
                How Startups Build Strong Brand Visibility
              </h3>
              <p className="text-on-surface-variant mb-6 md:mb-8 leading-relaxed text-[15px] md:text-[18px]">
                Traditional DCO is being disrupted by generative models. Learn how to architect a system that generates thousands of on-brand variations.
              </p>
              <div className="flex items-center gap-3 p-3 bg-[#F3EDE6]/60 border border-[#E7DDD2]/40 rounded-2xl w-fit pr-6">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-[14px]">SM</div>
                <div>
                  <p className="font-bold leading-none text-[15px] text-[#1e1b17]">Sarah Miller</p>
                  <p className="text-[11px] text-on-surface-variant mt-1.5 font-medium">Creative Tech Lead</p>
                </div>
              </div>
            </div>
          </article>

          {/* Article 3 */}
          <article
            onClick={() => handleArticleClick('future-of-marketing-technology')}
            className="stagger-item grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center group cursor-pointer"
          >
            <div className="md:col-span-5 aspect-[16/9] md:aspect-[4/3] rounded-3xl overflow-hidden border border-[#E7DDD2] shadow-lg group-hover:shadow-primary/10 transition-all">
              <img
                alt="The Future of MarTech"
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj0mRNIo4PFiNRCJlLglMzo_yKVnihoaZOTDxkVzzJGkeCMXwn35pMOKT4PTWpWBCKGFcphuNhT8T26jBkri-BSi40xT0tS-qcRU1_9Fbo1fWAasO2shbbBse7MZ3x1DUS-OfGzjbjgUUu2YKfmIOrKRUkdPJK3y6jkPT7UNQUxcM80juboTBKH3xYPLvKoZ3kyQCqSO_dSdjds0wkFM4KwvY3Lh4WGq1CWADNAC_DUoslr0fWxFrMif1B0ejtrGXjcY47t9ZnUTE"
              />
            </div>
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-5">
                <span className="text-[11px] md:text-caption font-bold text-[#F47C3C] bg-[#FFF3EB] px-3.5 py-1 rounded-full uppercase tracking-wider">
                  TECHNOLOGY
                </span>
                <span className="text-on-surface-variant text-[11px] md:text-caption flex items-center gap-1.5 font-medium">
                  <span className="material-symbols-outlined text-[15px]">calendar_today</span> Oct 15, 2026 • 10 min read
                </span>
              </div>
              <h3 className="font-h3 mb-3 md:mb-5 group-hover:text-primary transition-colors leading-tight font-bold text-[22px] md:text-[34px] text-[#1e1b17]">
                The Future of Marketing Technology
              </h3>
              <p className="text-on-surface-variant mb-6 md:mb-8 leading-relaxed text-[15px] md:text-[18px]">
                Exploring the convergence of decentralized data and autonomous agents in the next generation of the stack.
              </p>
              <div className="flex items-center gap-3 p-3 bg-[#F3EDE6]/60 border border-[#E7DDD2]/40 rounded-2xl w-fit pr-6">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-[14px]">AM</div>
                <div>
                  <p className="font-bold leading-none text-[15px] text-[#1e1b17]">Alex Mercer</p>
                  <p className="text-[11px] text-on-surface-variant mt-1.5 font-medium">Principal Architect</p>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-16 md:mt-24 flex justify-center">
          <button
            onClick={() => handleCategoryClick('All')}
            className="group bg-surface-container-lowest border border-outline-variant px-8 py-3.5 md:px-12 md:py-5 rounded-xl md:rounded-2xl font-bold hover:border-primary transition-all text-[14px] md:text-body flex items-center gap-3"
          >
            Load More Articles <span className="material-symbols-outlined group-hover:rotate-180 transition-transform text-[20px]">refresh</span>
          </button>
        </div>
      </section>

      {/* Advanced Knowledge Assets */}
      <section className="reveal-node bg-[#252222] text-white py-20 md:py-40 relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative">
          <div className="mb-12 md:mb-20 text-center">
            <span className="text-[11px] md:text-caption font-bold mb-2 md:mb-4 block uppercase tracking-widest text-[#F47C3C]">RESEARCH DEPOT</span>
            <h2 className="text-[32px] md:text-h2 font-h2 font-bold tracking-tight">Advanced Knowledge Assets</h2>
            <div className="w-16 md:w-24 h-1 mx-auto mt-4 md:mt-6 rounded-full bg-[#F47C3C]"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {/* Guides */}
            <div className="bg-white/5 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 group hover:border-[#F47C3C] transition-all duration-500 hover:bg-white/10 flex flex-col h-full">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#F47C3C]/10 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] text-[#F47C3C]">
                  book
                </span>
              </div>
              <h4 className="text-[20px] md:text-h3 font-h3 font-bold mb-3 md:mb-4">Technical Guides</h4>
              <p className="text-white/60 mb-6 md:mb-8 text-[14px] md:text-[16px] leading-relaxed flex-grow">
                Step-by-step implementation blueprints for complex marketing technology deployments.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                <li className="flex items-center text-white/80 text-[14px] md:text-[15px]">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px] mr-2 md:mr-3 text-[#F47C3C]">check_circle</span> CDP Implementation Guide
                </li>
                <li className="flex items-center text-white/80 text-[14px] md:text-[15px]">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px] mr-2 md:mr-3 text-[#F47C3C]">check_circle</span> GA4 BigQuery Export Setup
                </li>
              </ul>
              <button
                onClick={() => handleCategoryClick('Guides')}
                className="font-bold flex items-center text-[#F47C3C] hover:text-white transition-colors mt-auto text-[14px] md:text-body cursor-pointer group/btn"
              >
                READ GUIDES <span className="material-symbols-outlined ml-2 text-[20px] transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
              </button>
            </div>

            {/* Reports */}
            <div className="bg-white/5 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 group hover:border-[#F47C3C] transition-all duration-500 hover:bg-white/10 flex flex-col h-full">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#F47C3C]/10 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] text-[#F47C3C]">
                  file_open
                </span>
              </div>
              <h4 className="text-[20px] md:text-h3 font-h3 font-bold mb-3 md:mb-4">Market Reports</h4>
              <p className="text-white/60 mb-6 md:mb-8 text-[14px] md:text-[16px] leading-relaxed flex-grow">
                Quarterly data-driven insights on market share, spend trends, and vendor landscape shifts.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                <li className="flex items-center text-white/80 text-[14px] md:text-[15px]">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px] mr-2 md:mr-3 text-[#F47C3C]">check_circle</span> Q3 2026 AdTech Spend Report
                </li>
                <li className="flex items-center text-white/80 text-[14px] md:text-[15px]">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px] mr-2 md:mr-3 text-[#F47C3C]">check_circle</span> SaaS Benchmarking 2026
                </li>
              </ul>
              <button
                onClick={() => handleCategoryClick('Reports')}
                className="font-bold flex items-center text-[#F47C3C] hover:text-white transition-colors mt-auto text-[14px] md:text-body cursor-pointer group/btn"
              >
                READ REPORTS <span className="material-symbols-outlined ml-2 text-[20px] transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
              </button>
            </div>

            {/* Tools */}
            <div className="bg-white/5 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 group hover:border-[#F47C3C] transition-all duration-500 hover:bg-white/10 flex flex-col h-full sm:col-span-2 lg:col-span-1 max-w-md mx-auto sm:max-w-none w-full">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#F47C3C]/10 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px] md:text-[40px] text-[#F47C3C]">
                  settings
                </span>
              </div>
              <h4 className="text-[20px] md:text-h3 font-h3 font-bold mb-3 md:mb-4">Tools &amp; Templates</h4>
              <p className="text-white/60 mb-6 md:mb-8 text-[14px] md:text-[16px] leading-relaxed flex-grow">
                Practical calculators, RFP templates, and audit checklists for operational excellence.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                <li className="flex items-center text-white/80 text-[14px] md:text-[15px]">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px] mr-2 md:mr-3 text-[#F47C3C]">check_circle</span> MarTech Stack Audit Canvas
                </li>
                <li className="flex items-center text-white/80 text-[14px] md:text-[15px]">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px] mr-2 md:mr-3 text-[#F47C3C]">check_circle</span> Attribution ROI Calculator
                </li>
              </ul>
              <button
                onClick={() => handleCategoryClick('Tools')}
                className="font-bold flex items-center text-[#F47C3C] hover:text-white transition-colors mt-auto text-[14px] md:text-body cursor-pointer group/btn"
              >
                EXPLORE <span className="material-symbols-outlined ml-2 text-[20px] transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="reveal-node py-16 md:py-40 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="relative bg-[#F3EDE6]/60 border border-[#E7DDD2] p-10 md:p-24 flex flex-col items-center text-center rounded-3xl overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-48 h-48 md:w-80 md:h-80 bg-[#008C75]/5 rounded-full -mr-20 -mt-20 md:-mr-32 md:-mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 md:w-80 md:h-80 bg-[#008C75]/5 rounded-full -ml-20 -mb-20 md:-ml-32 md:-mb-32 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center w-full">
            <h2 className="text-[32px] md:text-h1 font-h2 mb-4 md:mb-8 text-[#1e1b17] leading-tight font-bold">Ready to Explore More?</h2>
            <p className="text-on-surface-variant max-w-2xl mb-8 md:mb-12 text-[16px] md:text-[20px] font-medium leading-relaxed">
              Join 15,000+ marketing professionals who rely on MarTechAdda for their daily dose of knowledge architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center w-full sm:w-auto">
              <button
                onClick={() => handleCategoryClick('All')}
                className="w-full sm:w-auto bg-[#008C75] text-white px-10 py-4 md:px-12 md:py-5 rounded-2xl font-bold hover:bg-[#007A67] transition-all shadow-lg text-[16px] md:text-body cursor-pointer"
              >
                Explore Articles
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto bg-white border border-[#E7DDD2] text-on-surface px-10 py-4 md:px-12 md:py-5 rounded-2xl font-bold hover:bg-[#F3EDE6]/40 transition-all shadow-md text-[16px] md:text-body cursor-pointer"
              >
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
