import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, TrendingUp, Users, Shield } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Lead QA Engineer',
      company: 'Astound Digital',
      period: '2023 - Present',
      location: 'Ahmedabad, Gujarat, India',
      type: 'Full-time Enterprise Practice',
      description: 'Heading end-to-end quality assurance across premier Salesforce B2B Commerce, B2C Commerce (SFCC), and Salesforce Data Cloud implementations. Directing test architecture, mentoring QA team members, and establishing zero-defect deployment criteria with global PMs and stakeholders.',
      highlights: [
        'Spearheaded QA delivery for high-visibility multi-currency luxury retail and beverage commerce storefronts.',
        'Engineered automated regression and API test suites cutting release cycle duration by over 40%.',
        'Audited data integrity, Calculated Insights, and identity resolution rules across 14M+ customer records in Salesforce Data Cloud.',
        'Mentored junior and mid-level QA engineers in automation frameworks, test analysis, and Salesforce Business Manager.',
      ],
      skills: ['Salesforce B2B', 'SFCC', 'Data Cloud', 'Robot Framework', 'Copado Robotic', 'API Testing'],
    },
    {
      role: 'Senior QA Engineer',
      company: 'Astound Digital',
      period: '2021 - 2023',
      location: 'Ahmedabad, Gujarat, India',
      type: 'E-Commerce Practice',
      description: 'Owned functional, regression, mobile, and third-party integration testing across high-traffic global storefronts on SFCC and Shopify Plus.',
      highlights: [
        'Executed multi-locale QA across 14 international regional storefronts with localized currencies, languages, and tax rules.',
        'Validated complex Business Manager promotion cartridges, coupon engines, and ERP order webhook synchronizations.',
        'Maintained 100% on-time milestone delivery record across all assigned enterprise launch sprints.',
      ],
      skills: ['SFCC Cartridges', 'Shopify Plus', 'Postman', 'Jira / Xray', 'Cross-Browser Testing'],
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-3">
            Career Progression // Astound Digital
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            Proven Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Leadership.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
          Leading test architecture, mentoring engineers, and safeguarding production releases for Fortune 500 commerce brands.
        </p>
      </div>

      {/* Timeline List */}
      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="rounded-3xl bg-dark-900/80 border border-white/10 hover:border-blue-500/30 p-8 backdrop-blur-xl transition-all duration-300 shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-display font-bold text-white">
                    {exp.role}
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {exp.company}
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-400 mt-2 flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                  <span>{exp.location}</span>
                  <span>•</span>
                  <span>{exp.type}</span>
                </p>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-950/80 border border-white/5 text-xs font-mono text-zinc-300 shrink-0">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                <span>{exp.period}</span>
              </div>
            </div>

            <p className="mt-6 text-sm text-zinc-300 leading-relaxed font-normal">
              {exp.description}
            </p>

            {/* Key Accomplishments */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              {exp.highlights.map((item, hIdx) => (
                <div
                  key={hIdx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-dark-950/50 border border-white/5 text-xs text-zinc-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {exp.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-dark-950 text-zinc-400 border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
