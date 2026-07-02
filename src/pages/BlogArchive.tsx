import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { mockPosts } from '../data/posts';
import type { NavigationExtra } from '../types/navigation';

interface BlogArchiveProps {
  onNavigate: (page: string, extra?: NavigationExtra) => void;
  initialFilter?: string;
}

export const BlogArchive: React.FC<BlogArchiveProps> = ({ onNavigate, initialFilter = 'All' }) => {
  const [prevFilter, setPrevFilter] = useState(initialFilter);
  const [activeCategory, setActiveCategory] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  if (initialFilter !== prevFilter) {
    setPrevFilter(initialFilter);
    setActiveCategory(initialFilter);
  }

  // Set up scroll reveal hooks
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

  // Featured article info (Stitch featured post or mock fallback)
  const featuredPost = mockPosts.find(p => p.slug === 'future-human-ai-collaboration') || mockPosts[4];

  // Filters categories: Design, Technology, Career, Productivity, Marketing
  const defaultCategories = ['All', 'Design', 'Technology', 'Career', 'Productivity', 'Marketing'];
  const categoryFilters = defaultCategories.includes(activeCategory) || activeCategory === 'Featured'
    ? defaultCategories
    : [...defaultCategories, activeCategory];

  // Handle post filtering
  const filteredPosts = mockPosts.filter((post) => {
    // Exclude the featured highlight post from the standard grid lists so it doesn't duplicate
    if (post.id === featuredPost.id && (activeCategory === 'All' || activeCategory === 'Featured') && searchQuery === '') return false;
    
    const matchesCategory = activeCategory === 'All' || activeCategory === 'Featured' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination calculation
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handlePageChange = (pageNum: number) => {
    setCurrentPage(pageNum);
    const el = document.getElementById('archive-filter-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput && emailInput.includes('@')) {
      setNewsletterSubscribed(true);
      setEmailInput('');
    }
  };

  const getPageTitle = () => {
    if (activeCategory === 'Featured') {
      return 'Featured Articles';
    }
    if (activeCategory === 'All') {
      return 'Latest Articles';
    }
    return `${activeCategory} Articles`;
  };

  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden pt-12">
      {/* Page Header */}
      <section className="reveal-node py-16 md:py-24 text-center active">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <span className="bg-primary/10 text-primary text-[10px] md:text-caption font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
            Knowledge • Technology • Startups
          </span>
          <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-h1 font-bold text-on-background mb-6 leading-tight">
            {getPageTitle()}
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto mb-10 text-[15px] md:text-[18px] leading-relaxed">
            Deep dives into technology, startups, marketing, design, productivity, and the future of digital products. Crafted for the curious and the bold.
          </p>

          <div className="max-w-xl mx-auto">
            {newsletterSubscribed ? (
              <div className="bg-primary/10 text-primary border border-primary/20 rounded-xl p-4 font-bold text-center">
                Subscription successful! Check your inbox soon.
              </div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white border border-outline-variant rounded-xl px-5 py-3.5 flex-grow focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  aria-label="Email subscription input"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary text-white font-bold px-6 py-3.5 rounded-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-md shrink-0"
                >
                  Subscribe to newsletter
                </button>
              </form>
            )}
            <p className="text-[11px] uppercase tracking-wider text-on-surface-variant mt-3 block font-semibold">
              Join 850+ readers receiving weekly insights.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Highlight Section */}
      {featuredPost && (
        <section className="reveal-node py-12 md:py-20 bg-surface-container-low">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] md:text-caption mb-4 block">
              Featured Article
            </span>
            <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-12 items-stretch group">
              <div className="md:col-span-6 overflow-hidden min-h-[250px] md:min-h-full">
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-6 p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-lg border border-primary/20 uppercase tracking-wider">
                      {featuredPost.category}
                    </span>
                    <span className="text-[12px] text-on-surface-variant font-medium">
                      {featuredPost.readTime}
                    </span>
                  </div>
                  
                  <h2
                    className="text-[24px] md:text-[36px] font-h2 font-bold mb-4 text-on-background group-hover:text-primary transition-colors leading-tight cursor-pointer"
                    onClick={() => onNavigate('blog-post', { slug: featuredPost.slug })}
                  >
                    {featuredPost.title}
                  </h2>
                  <p className="text-on-surface-variant text-[15px] md:text-[18px] leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-outline-variant/30">
                  <img
                    src={featuredPost.author.avatar}
                    alt={featuredPost.author.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-on-surface leading-none mb-1">{featuredPost.author.name}</div>
                    <div className="text-[11px] text-on-surface-variant font-medium">{featuredPost.date}</div>
                  </div>
                </div>

                <a
                  href={`#blog-post/${featuredPost.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog-post', { slug: featuredPost.slug });
                  }}
                  className="mt-8 flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all text-body w-fit"
                >
                  Read Full Article <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters and Search Bar */}
      <section id="archive-filter-bar" className="reveal-node py-8 bg-background border-b border-outline-variant/60">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 text-[14px] rounded-lg font-bold border transition-all ${
                  activeCategory === cat || (cat === 'All' && activeCategory === 'Featured')
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white border-outline-variant text-on-surface hover:bg-surface-container-low'
                }`}
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentPage(1);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full bg-white border border-outline-variant rounded-xl pl-5 pr-10 py-2.5 text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search posts"
            />
            <Search className="absolute right-3.5 top-3.5 text-on-surface-variant" size={16} />
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="reveal-node py-16 md:py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          {currentPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentPosts.map((post) => (
                  <div key={post.id} className="stagger-item">
                    <BlogCard
                      post={post}
                      onClick={(slug) => onNavigate('blog-post', { slug })}
                    />
                  </div>
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-16 pt-8 border-t border-outline-variant/30">
                  <button
                    className="p-2.5 border border-outline-variant rounded-lg text-on-surface-variant hover:border-primary disabled:opacity-40 transition-colors"
                    onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      className={`px-4 py-2 text-[14px] font-bold rounded-lg border transition-all ${
                        currentPage === page
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-white border-outline-variant text-on-surface-variant hover:border-primary'
                      }`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    className="p-2.5 border border-outline-variant rounded-lg text-on-surface-variant hover:border-primary disabled:opacity-40 transition-colors"
                    onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-[20px] font-bold text-on-background mb-2">No articles found</h3>
              <p className="text-on-surface-variant text-[14px]">
                Try clearing your search query or choosing another category filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default BlogArchive;
