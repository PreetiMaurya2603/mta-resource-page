import React, { useEffect } from 'react';
import { Share2, Bookmark, BookmarkCheck, ArrowLeft } from 'lucide-react';
import { NewsletterBanner } from '../components/NewsletterBanner';
import { mockPosts } from '../data/posts';
import type { NavigationExtra } from '../types/navigation';

interface BlogPostProps {
  slug: string;
  onNavigate: (page: string, extra?: NavigationExtra) => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ slug, onNavigate }) => {
  // Find current post by slug
  const post = mockPosts.find(p => p.slug === slug) || mockPosts[3];

  // Find related articles (3 articles from the same category or random ones, excluding current post)
  const relatedPosts = mockPosts
    .filter(p => p.id !== post.id)
    .slice(0, 3);

  const [isBookmarked, setIsBookmarked] = React.useState(false);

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
  }, [slug]); // re-run if slug changes and new node elements render

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(`Copied link to clipboard: ${window.location.href}`);
    }
  };

  const getBadgeStyles = (category: string) => {
    switch (category) {
      case 'Design':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Technology':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Career':
        return 'bg-[#a04100]/10 text-[#a04100] border-[#a04100]/20';
      case 'Productivity':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Marketing':
        return 'bg-[#006b58]/10 text-[#006b58] border-[#006b58]/20';
      case 'AI':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Analytics':
        return 'bg-teal-50 text-teal-700 border-teal-100';
      case 'Guides':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Reports':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Tools':
        return 'bg-orange-50 text-orange-700 border-orange-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden pt-12">
      {/* Post Header */}
      <section className="reveal-node py-12 md:py-16 active">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-on-surface-variant text-[13px] font-medium mb-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-primary transition-colors"
            >
              Home
            </a>
            <span className="text-outline-variant">/</span>
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="hover:text-primary transition-colors"
            >
              Blog
            </a>
            <span className="text-outline-variant">/</span>
            <span className="text-on-surface font-semibold">{post.category}</span>
          </div>

          <div className="mb-4">
            <span className={`text-[10px] md:text-caption font-bold px-3 py-1 rounded-lg border uppercase tracking-wider ${getBadgeStyles(post.category)}`}>
              {post.category}
            </span>
          </div>

          <h1 className="text-[32px] sm:text-[44px] md:text-[54px] font-h1 font-bold text-on-background leading-tight mb-8">
            {post.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-outline-variant/60 pb-8">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover border border-outline-variant/50"
              />
              <div>
                <div className="font-bold text-on-surface text-[15px] md:text-[18px]">{post.author.name}</div>
                <div className="text-[12px] md:text-[14px] text-on-surface-variant font-medium mt-0.5">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="p-2.5 border border-outline-variant rounded-xl text-on-surface hover:text-primary hover:border-primary transition-all shadow-sm"
                onClick={handleShare}
                aria-label="Share article"
              >
                <Share2 size={16} />
              </button>
              <button
                className="p-2.5 border border-outline-variant rounded-xl text-on-surface hover:text-primary hover:border-primary transition-all shadow-sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
                aria-label={isBookmarked ? "Remove bookmark" : "Bookmark article"}
                style={{ color: isBookmarked ? '#F47C3C' : 'inherit', borderColor: isBookmarked ? '#F47C3C' : '' }}
              >
                {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Cover Image */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-12">
        <div className="rounded-2xl md:rounded-[2rem] overflow-hidden shadow-md max-h-[500px]">
          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover aspect-[21/9]" />
        </div>
      </section>

      {/* Main Post Grid */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Body Column */}
          <article className="lg:col-span-8 space-y-6 text-on-surface-variant text-[16px] md:text-[18px] leading-relaxed">
            {post.content ? (
              post.content.split('\n\n').map((para, idx) => {
                const trimmed = para.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith('## ')) {
                  return <h2 key={idx} className="text-[24px] md:text-[32px] font-h2 font-bold text-on-background mt-10 mb-4">{trimmed.substring(3)}</h2>;
                }
                if (trimmed.startsWith('# ')) {
                  return <h2 key={idx} className="text-[24px] md:text-[32px] font-h2 font-bold text-on-background mt-10 mb-4">{trimmed.substring(2)}</h2>;
                }
                if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
                  return <blockquote key={idx} className="border-l-4 border-[#F47C3C] pl-6 py-2 my-8 italic text-on-surface font-semibold text-[18px] md:text-[22px]">{trimmed}</blockquote>;
                }

                return <p key={idx} dangerouslySetInnerHTML={{ __html: trimmed }}></p>;
              })
            ) : (
              <>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sed pretium sapien. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Vestibulum varius dictum ex.
                </p>
                <p>
                  Mauris sed porta ante. Sed convallis lectus eu justo lacinia, ut rhoncus lectus facilisis. Integer interdum tristique urna, id eleifend massa ultrices vitae. Fusce scelerisque tellus sed sollicitudin auctor.
                </p>
              </>
            )}

            {/* Key Takeaways Card */}
            {post.takeaways && post.takeaways.length > 0 && (
              <div className="bg-[#006b58]/5 border border-[#006b58]/20 p-6 md:p-8 rounded-xl md:rounded-2xl my-10">
                <h4 className="flex items-center gap-2 text-[#006b58] font-bold text-[18px] md:text-[20px] mb-4">
                  <Bookmark size={18} /> Key Takeaways
                </h4>
                <ul className="space-y-3 list-disc pl-5 text-on-surface">
                  {post.takeaways.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-10 font-medium">
              We'd love to hear your thoughts on this subject. Drop Cristine an email or reach out via socials to continue the dialogue!
            </p>
            
            <button 
              className="inline-flex items-center gap-2 border border-outline-variant text-on-surface px-6 py-3 rounded-lg font-bold hover:bg-surface-container-low transition-all hover:scale-105 active:scale-95 shadow-sm mt-8"
              onClick={() => onNavigate('blog')}
            >
              <ArrowLeft size={16} /> Back to Blog List
            </button>
          </article>

          {/* Sidebar Column */}
          <aside className="lg:col-span-4 space-y-10">
            {/* About Author Widget */}
            <div className="bg-white border border-outline-variant rounded-xl md:rounded-2xl p-6 md:p-8 flex flex-col items-center text-center shadow-sm">
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="w-20 h-20 rounded-full object-cover border border-outline-variant/60 mb-4"
              />
              <h3 className="text-[20px] font-bold text-on-background mb-1">{post.author.name}</h3>
              <div className="text-[12px] md:text-caption font-bold text-[#F47C3C] uppercase tracking-wider mb-4">{post.author.role}</div>
              <p className="text-on-surface-variant text-[14px] leading-relaxed mb-6">{post.author.bio}</p>
              <button 
                className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 px-4 py-2.5 rounded-lg font-bold transition-colors"
                onClick={() => onNavigate('about')}
              >
                View Profile
              </button>
            </div>

            {/* Related Articles Widget */}
            <div className="bg-white border border-outline-variant rounded-xl md:rounded-2xl p-6 md:p-8 shadow-sm">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#006b58] mb-6">Related Articles</h4>
              <div className="space-y-6">
                {relatedPosts.map((rPost) => (
                  <div key={rPost.id} className="flex gap-4 group items-center">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-outline-variant/60">
                      <img src={rPost.imageUrl} alt={rPost.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div>
                      <h5 
                        className="font-bold text-[14px] md:text-[16px] text-on-background leading-snug group-hover:text-primary transition-colors cursor-pointer line-clamp-2" 
                        onClick={() => {
                          onNavigate('blog-post', { slug: rPost.slug });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {rPost.title}
                      </h5>
                      <span className="text-[11px] text-on-surface-variant font-medium mt-1 block">{rPost.readTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Newsletter Signup Bottom */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <NewsletterBanner 
          title="Stay Ahead of the Curve"
          subtitle="Subscribe to the MarTech Briefing. Weekly insights into MarTech, design philosophy, and digital craftsmanship delivered to your inbox."
          buttonText="Join"
        />
      </section>
    </div>
  );
};
export default BlogPost;
