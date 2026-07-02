import React from 'react';

interface Expert {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  specialty: string;
}

const mockExperts: Expert[] = [
  {
    id: 1,
    name: "Jason Dhillon",
    role: "Head of Engineering",
    bio: "Specializes in marketing infrastructure architecture, server-side tracking, and CDP implementations.",
    avatar: "JD",
    specialty: "MarTech Infrastructure"
  },
  {
    id: 2,
    name: "Sarah Miller",
    role: "Creative Tech Lead",
    bio: "Focuses on generative design models, dynamic creative optimization (DCO), and user experience engineering.",
    avatar: "SM",
    specialty: "Branding & UX"
  },
  {
    id: 3,
    name: "Alex Mercer",
    role: "Principal Architect",
    bio: "Expert in autonomous agents, decentralized data systems, and web attribution models.",
    avatar: "AM",
    specialty: "AI & ML"
  },
  {
    id: 4,
    name: "Preeti Maurya",
    role: "Senior Growth Marketer",
    bio: "Focuses on marketing funnel automation, customer acquisition channels, and cohort retention models.",
    avatar: "PM",
    specialty: "Growth Marketing"
  },
  {
    id: 5,
    name: "Elena Rostova",
    role: "Data Privacy Consultant",
    bio: "Advises on GDPR compliance, clean room tracking setups, and first-party cookies architecture.",
    avatar: "ER",
    specialty: "Analytics & Privacy"
  },
  {
    id: 6,
    name: "Marcus Aurelius",
    role: "CDP Strategy Lead",
    bio: "Architects enterprise Customer Data Platform initiatives and real-time marketing activation systems.",
    avatar: "MA",
    specialty: "Data Strategy"
  }
];

export const Experts: React.FC = () => {
  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden pt-12">
      {/* Experts Hero Area */}
      <section className="py-16 md:py-24 text-center">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-center">
          <span className="bg-primary/10 text-primary text-[11px] md:text-caption font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
            Directory
          </span>
          <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-h1 font-bold text-on-background mb-6 leading-tight">
            Our Experts Directory
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-[15px] md:text-[18px] leading-relaxed">
            Connect with certified professionals, engineers, and growth architects to scale your marketing and technology stacks.
          </p>
        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-12 pb-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockExperts.map((expert) => (
            <div key={expert.id} className="bg-white border border-[#E7DDD2] rounded-3xl p-8 hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-[18px]">
                    {expert.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-[18px] md:text-[20px] text-[#1e1b17] leading-tight">{expert.name}</h3>
                    <p className="text-[12px] md:text-caption text-on-surface-variant mt-1 font-medium">{expert.role}</p>
                  </div>
                </div>

                <span className="bg-[#FFF3EB] text-[#F47C3C] text-[11px] font-bold px-3 py-1 rounded-lg inline-block tracking-wider mb-4">
                  {expert.specialty}
                </span>

                <p className="text-on-surface-variant text-[14px] md:text-[15px] leading-relaxed mb-6">
                  {expert.bio}
                </p>
              </div>

              <button
                onClick={() => alert(`Connecting with ${expert.name}...`)}
                className="w-full bg-[#008C75] text-white font-bold py-3.5 rounded-2xl hover:bg-[#007A67] transition-all text-[14px] cursor-pointer shadow-md mt-4"
              >
                Schedule Consultation
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default Experts;
