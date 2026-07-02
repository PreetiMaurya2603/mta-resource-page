import React, { useState } from 'react';
import { NewsletterBanner } from '../components/NewsletterBanner';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      setError('Please fill in all the fields before submitting.');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden pt-12">
      {/* Contact Hero Area */}
      <section className="py-16 md:py-24 text-center">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-center">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
            alt="Cristine profile" 
            className="w-20 h-20 rounded-full object-cover border border-outline-variant/60 mb-6 shadow-md" 
          />
          <span className="bg-primary/10 text-primary text-[10px] md:text-caption font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
            Contact
          </span>
          <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-h1 font-bold text-on-background mb-6 leading-tight">
            Get in Touch
          </h1>
          <p className="text-on-surface-variant max-w-xl mx-auto text-[15px] md:text-[18px] leading-relaxed">
            Ready to scale your digital strategy? I'm open to marketing inquiries, startup collaborations, and creative discussions.
          </p>
        </div>
      </section>

      {/* Form Submission Area */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-margin-mobile">
          {isSubmitted && (
            <div className="bg-primary/10 text-primary border border-primary/20 rounded-xl p-4 font-bold text-center mb-8 shadow-sm">
              Thank you! Your message has been sent successfully. I will get back to you shortly.
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 font-bold text-center mb-8 shadow-sm">
              {error}
            </div>
          )}

          <div className="bg-white border border-outline-variant rounded-2xl p-8 md:p-12 shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label htmlFor="contact-name" className="text-caption font-bold text-on-surface-variant mb-2">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="John Doe"
                    className="bg-white border border-outline-variant rounded-xl px-4 py-3 text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="contact-email" className="text-caption font-bold text-on-surface-variant mb-2">Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="hello@example.com"
                    className="bg-white border border-outline-variant rounded-xl px-4 py-3 text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-subject" className="text-caption font-bold text-on-surface-variant mb-2">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="Inquiry about..."
                  className="bg-white border border-outline-variant rounded-xl px-4 py-3 text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-message" className="text-caption font-bold text-on-surface-variant mb-2">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="How can I help you?"
                  className="bg-white border border-outline-variant rounded-xl px-4 py-3 text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all min-h-[160px]"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-md mt-4"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stay Updated Newsletter */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <NewsletterBanner 
          title="Stay Updated"
          subtitle="Join the community for bi-weekly insights on design and technology."
          buttonText="Join Newsletter"
        />
      </section>
    </div>
  );
};
export default Contact;
