import React, { useState } from 'react';

interface NewsletterBannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

export const NewsletterBanner: React.FC<NewsletterBannerProps> = ({
  title = "Stay Updated",
  subtitle = "Join 2,000+ subscribers and get my weekly letter on design, tech, and creative business delivered straight to your inbox.",
  buttonText = "Subscribe"
}) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
      }
    setError('');
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <div className="bg-surface-container-high border border-outline-variant p-8 md:p-12 text-center rounded-2xl md:rounded-3xl shadow-md my-16 max-w-4xl mx-auto">
      <h3 className="text-[24px] md:text-[32px] font-h3 font-bold text-on-background mb-3">{title}</h3>
      <p className="text-on-surface-variant max-w-2xl mx-auto mb-8 text-[14px] md:text-[16px] leading-relaxed">{subtitle}</p>

      {isSubscribed ? (
        <div className="bg-primary/10 text-primary border border-primary/20 rounded-xl p-4 font-bold text-center max-w-md mx-auto">
          Thank you! You have successfully subscribed to our newsletter.
        </div>
      ) : (
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="your@email.com"
            className="bg-white border border-outline-variant rounded-xl px-5 py-3 flex-grow focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email Address"
            required
          />
          <button
            type="submit"
            className="bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            {buttonText}
          </button>
        </form>
      )}
      
      {error && (
        <p className="text-error text-[13px] mt-2 font-medium">
          {error}
        </p>
      )}

      <p className="text-[11px] uppercase tracking-wider text-on-surface-variant/70 mt-4 block font-semibold">
        No Spam. Only pure craftsmanship.
      </p>
    </div>
  );
};
