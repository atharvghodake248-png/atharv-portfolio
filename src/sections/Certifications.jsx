import React, { useState } from 'react';
import { Eye, ExternalLink, Award, Calendar } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { CertificateModal } from '../components/CertificateModal';
import { certifications } from '../data/portfolioData';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Credentials"
              title="Certifications & Professional Learning"
              description="Continuous learning, practical skills, and professional development."
            />
          </div>

          <Reveal className="self-start sm:self-end mb-0 sm:mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-300">
              <Award className="h-3.5 w-3.5" />
              <span>{certifications.length} Verified Certificates</span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <Reveal
              key={cert.id}
              delay={idx * 0.05}
              className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-slate-200 to-slate-200 dark:from-white/10 dark:via-white/5 dark:to-white/10 hover:from-blue-500/60 hover:via-violet-500/50 hover:to-cyan-400/60 transition-all duration-300 flex"
            >
              <article className="w-full rounded-[calc(1rem-1px)] bg-white/95 dark:bg-slatecard/95 backdrop-blur-xl overflow-hidden flex flex-col justify-between">
                {/* Cropped Certificate Preview */}
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Preview ${cert.title}`}
                    className="relative block w-full aspect-[16/11] overflow-hidden bg-slate-900 border-b border-slate-200/80 dark:border-white/[0.08] cursor-pointer text-left"
                  >
                    <img
                      src={cert.image}
                      alt={cert.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-obsidian/75 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                      {cert.category}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-obsidian/80 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="h-3.5 w-3.5 text-cyan-400" />
                      Preview
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-blue-600 dark:text-cyan-400 truncate">
                        {cert.issuer}
                      </span>
                      {cert.year && (
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Calendar className="h-3 w-3 text-violet-500" />
                          {cert.year}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-200/80 dark:border-white/[0.06] flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white/10 hover:bg-gradient-to-r hover:from-blue-600 hover:to-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition-all"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </button>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Verify
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
