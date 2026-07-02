import React, { useEffect } from 'react';
import { Leaf, Cpu, ShieldCheck } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const expertTags = [
    'Strategic Planning',
    'Marketing Automation',
    'Data Analytics',
    'CRM Implementation',
    'SEO & Content Strategy',
    'User Experience Design',
    'Omnichannel Campaigns',
    'Conversion Rate Optimization'
  ];

  const milestones = [
    {
      year: '2023 - PRESENT',
      role: 'Founder at MarTechAdda',
      desc: "Launched the premier educational platform for marketing technologists, reaching over 50K monthly readers in the first year by combining tech breakdowns with premium UI/UX standards."
    },
    {
      year: '2021 - 2023',
      role: 'Director of Digital Strategy',
      desc: "Led a team of 15 to scale an e-commerce startup's revenue by 300% through predictive lead scoring, automated segmentation, and cohesive visual touchpoints."
    },
    {
      year: '2018 - 2021',
      role: 'Senior MarTech Consultant',
      desc: "Consulted for Fortune 500 brands on transitioning to privacy-first marketing infrastructures, establishing data clean rooms, and auditing stack efficiency."
    }
  ];

  const philosophies = [
    {
      icon: <Leaf className="text-primary" size={28} />,
      title: 'Organic Growth',
      desc: 'I believe sustainable success comes from building systems that grow naturally with user trust, not through intrusive spam tactics.'
    },
    {
      icon: <Cpu className="text-primary" size={28} />,
      title: 'Human Precision',
      desc: 'Automation should enhance human creativity, not replace it. Every automated touchpoint must maintain a personal soul and visual dignity.'
    },
    {
      icon: <ShieldCheck className="text-primary" size={28} />,
      title: 'Radical Integrity',
      desc: 'Data transparency is the foundation of modern loyalty. We treat user data as a sacred trust, never as just another spreadsheet metric.'
    }
  ];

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

  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden pt-12">
      {/* Hero Bio Section */}
      <section className="reveal-node relative py-16 md:py-28 active">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="bg-primary/10 text-primary text-[10px] md:text-caption font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
              Founder & Visionary
            </span>
            <h1 className="text-[40px] md:text-[64px] font-h1 font-bold text-on-background mb-6 leading-tight">
              Cristine
            </h1>
            <p className="text-on-surface-variant text-[16px] md:text-[20px] leading-relaxed mb-8">
              Bridging the gap between creative storytelling and marketing technology to build digital experiences that resonate and convert in an ever-evolving ecosystem.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-sm"
                onClick={() => alert('Portfolio download or showcase!')}
              >
                View Portfolio
              </button>
              <button
                className="border border-outline-variant text-on-surface px-6 py-3 rounded-lg font-bold hover:bg-surface-container-low transition-all hover:scale-105 active:scale-95 shadow-sm"
                onClick={() => onNavigate('contact')}
              >
                Contact Me
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden shadow-xl border border-outline-variant/60 max-w-md w-full">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                alt="Cristine holding notebook"
                className="w-full h-auto object-cover aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Narrative */}
      <section className="reveal-node py-16 md:py-24 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <h2 className="text-[28px] md:text-[40px] font-h2 font-bold md:col-span-4 text-on-background">
            My Story
          </h2>
          <div className="md:col-span-8 space-y-6 text-on-surface-variant text-[16px] md:text-[18px] leading-relaxed">
            <p>
              The intersection of data and design has always been my playground. My journey at MarTechAdda began with a simple observation: the digital marketing landscape was becoming increasingly cluttered, yet authentic human connection was becoming harder to find.
            </p>
            <blockquote className="border-l-4 border-secondary pl-6 py-2 my-8 italic text-on-surface font-semibold text-[18px] md:text-[22px]">
              "In a world of algorithms, the most powerful tool remains the human narrative."
            </blockquote>
            <p>
              With a decade of experience navigating the complexities of marketing technology, I've dedicated my career to simplifying the sophisticated. I believe that technology should never be the barrier between a brand and its audience; it should be the invisible bridge that makes the message clearer.
            </p>
            <p>
              Today, through MarTechAdda, I help enterprises and startups alike harness the power of integrated marketing stacks to tell stories that matter, and measure the results that count.
            </p>
          </div>
        </div>
      </section>

      {/* Skillset Areas of Expertise */}
      <section className="reveal-node py-16 md:py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] md:text-caption mb-3 block">
            The Skillset
          </span>
          <h2 className="text-[32px] md:text-[44px] font-h2 font-bold text-on-background mb-8">
            Areas of Expertise
          </h2>
          <div className="flex flex-wrap gap-3">
            {expertTags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-surface border border-outline-variant/60 text-on-surface text-[14px] md:text-body px-4 py-2 rounded-lg font-medium transition-all hover:border-primary/50 hover:bg-surface-container shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Milestones (Timeline) */}
      <section className="reveal-node py-16 md:py-28 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-12">
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] md:text-caption mb-3 block">
              Retrospective
            </span>
            <h2 className="text-[32px] md:text-[44px] font-h2 font-bold text-on-background">
              Professional Milestones
            </h2>
            <p className="text-on-surface-variant mt-2 text-[16px] md:text-[18px]">
              A retrospective look at the defining moments and achievements that shaped my professional ethos.
            </p>
          </div>

          <div className="relative border-l border-outline/30 ml-3 space-y-12">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative pl-8 stagger-item">
                <div className="absolute -left-[9px] top-1.5 w-4.5 h-4.5 bg-primary rounded-full border-4 border-surface-container-low"></div>
                <div className="text-secondary text-[11px] md:text-caption font-bold tracking-wider mb-1">
                  {item.year}
                </div>
                <h3 className="text-[20px] md:text-[24px] font-h3 font-bold text-on-background mb-2">
                  {item.role}
                </h3>
                <p className="text-on-surface-variant text-[14px] md:text-[16px] leading-relaxed max-w-3xl">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Philosophy */}
      <section className="reveal-node py-16 md:py-28 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] md:text-caption mb-3 block">
              Core Values
            </span>
            <h2 className="text-[32px] md:text-[44px] font-h2 font-bold text-on-background">
              Personal Philosophy
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {philosophies.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-outline-variant rounded-xl md:rounded-2xl p-8 group hover:border-primary transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-[20px] font-bold text-on-background mb-3">{item.title}</h3>
                <p className="text-on-surface-variant text-[14px] md:text-[16px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect Banner CTA */}
      <section className="reveal-node py-16 md:py-28 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="bg-inverse-surface border border-white/10 p-10 md:p-20 flex flex-col items-center text-center rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl text-white">
            <h2 className="text-[32px] md:text-[44px] font-h2 font-bold mb-4">Let's Connect</h2>
            <p className="text-white/60 max-w-2xl mb-8 text-[16px] md:text-[20px] leading-relaxed">
              Ready to elevate your marketing stack or just want to talk about the future of digital experiences? I'm always open to new perspectives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
              <a
                href="mailto:hello@martechadda.com"
                className="bg-[#F47C3C] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#F47C3C]/90 transition-all hover:scale-105 active:scale-95 shadow-md text-center"
              >
                Send an Email
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="border border-white/30 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-center"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default About;
