import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '../data/posts';

interface BlogCardProps {
  post: BlogPost;
  onClick: (slug: string) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, onClick }) => {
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
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <article
      className="bg-white border border-outline-variant rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary/30 flex flex-col justify-between h-full"
      onClick={() => onClick(post.slug)}
    >
      <div>
        <div className="relative overflow-hidden aspect-[16/10]">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="p-6">
          <div className="mb-4">
            <span className={`text-[10px] md:text-caption font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wider ${getBadgeStyles(post.category)}`}>
              {post.category}
            </span>
          </div>
          <h3 className="text-[20px] md:text-[24px] font-h3 mb-3 group-hover:text-primary transition-colors font-bold leading-tight">
            {post.title}
          </h3>
          <p className="text-on-surface-variant text-[14px] md:text-[16px] leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>
      <div className="p-6 pt-0 mt-auto border-t border-outline-variant/30 flex justify-between items-center">
        <div className="text-[12px] md:text-[14px] text-on-surface-variant font-medium">
          <span>{post.date}</span>
          {post.readTime && (
            <>
              <span className="mx-2">•</span>
              <span>{post.readTime}</span>
            </>
          )}
        </div>
        <div className="p-2 bg-primary/5 rounded-full text-primary opacity-90 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100">
          <ArrowRight size={16} />
        </div>
      </div>
    </article>
  );
};
