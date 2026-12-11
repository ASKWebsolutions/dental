'use client';

import React from 'react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Building2, CalendarDays, GraduationCap, Quote, Sparkles, Stethoscope } from 'lucide-react';
import Container from '@/components/ui/Container';
import { resolveImageUrl } from '@/lib/media';
import { Doctor } from '@/types';

interface DoctorsGridProps {
  featuredDoctor: Doctor;
  doctors: Doctor[];
}

export const DoctorsGrid: React.FC<DoctorsGridProps> = ({ featuredDoctor, doctors }) => {
  const featuredPortrait = featuredDoctor.imagePath?.trim()
    ? resolveImageUrl(featuredDoctor.imagePath)
    : '';
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-8 md:py-12 bg-bg-alt overflow-hidden">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4"
        >
          <motion.article
            variants={cardVariants}
            className="group relative isolate overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-xl sm:col-span-2 xl:col-span-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className={`relative min-h-[20rem] overflow-hidden sm:min-h-[26rem] ${featuredPortrait ? 'bg-emerald-950' : 'bg-gradient-to-br from-emerald-100 via-teal-50 to-amber-50'}`}>
                {featuredPortrait ? (
                  <>
                    <Image
                      src={featuredPortrait}
                      alt=""
                      fill
                      aria-hidden="true"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="scale-110 object-cover object-center blur-xl"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-emerald-950/15" />
                    <Image
                      src={featuredPortrait}
                      alt={featuredDoctor.name}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </>
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-24 w-24 items-center justify-center rounded-full border border-emerald-900/10 bg-white/55 text-emerald-900/55 shadow-sm">
                      <Stethoscope className="h-10 w-10" />
                    </span>
                  </div>
                )}
              </div>

              <div className="relative flex min-h-[20rem] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-8 text-center text-white sm:min-h-[26rem] sm:p-10 lg:p-14">
                <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
                <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
                <div aria-hidden="true" className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
                <div aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-28 bg-gradient-to-r from-amber-300 to-transparent" />
                <div className="relative z-10 w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.035] px-5 py-8 shadow-2xl shadow-black/10 backdrop-blur-sm sm:px-8 sm:py-10">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-200/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredDoctor.title}
                  </span>
                  <h2 className="mt-5 font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                    {featuredDoctor.name}
                  </h2>
                  {featuredDoctor.bio && (
                    <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-emerald-50/85 sm:text-base">
                      {featuredDoctor.bio}
                    </p>
                  )}
                  <div className="mx-auto mt-6 flex max-w-xs items-center gap-3" aria-hidden="true">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-300/60" />
                    <span className="h-2 w-2 rotate-45 border border-amber-300/80" />
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-300/60" />
                  </div>
                  {featuredDoctor.experience && (
                    <div className="mx-auto mt-6 flex w-fit max-w-full items-center gap-4 rounded-2xl border border-white/10 bg-emerald-950/55 px-5 py-4 text-left shadow-inner shadow-white/5 sm:px-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200">
                        <CalendarDays className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-200/80">
                          Experience
                        </span>
                        <span className="mt-1 block text-sm font-semibold text-white sm:text-base">
                          {featuredDoctor.experience}
                        </span>
                      </span>
                    </div>
                  )}
                  {!!featuredDoctor.specialties?.length && (
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {featuredDoctor.specialties.map((specialty) => (
                        <span key={specialty} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-emerald-50">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  )}
                  {featuredDoctor.quote && (
                    <blockquote className="mx-auto mt-5 flex max-w-lg items-start justify-center gap-2 text-sm italic leading-relaxed text-emerald-100/80">
                      <Quote className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{featuredDoctor.quote}</span>
                    </blockquote>
                  )}
                </div>
              </div>
            </div>
          </motion.article>

          {doctors.map((doc) => (
            <motion.div
              key={doc.id}
              variants={cardVariants}
              className="group relative flex min-h-[19rem] flex-col items-center overflow-hidden rounded-3xl border border-emerald-900/10 bg-gradient-to-br from-white via-emerald-50/70 to-amber-50/60 p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-800/25 hover:shadow-xl sm:min-h-[21rem] sm:p-7"
            >
              <div className="absolute inset-x-8 top-0 z-10 h-1 rounded-b-full bg-gradient-to-r from-emerald-900 via-teal-500 to-amber-400 opacity-90" />
              <div className="relative -mx-6 -mt-6 mb-5 h-40 w-[calc(100%+3rem)] overflow-hidden bg-gradient-to-br from-emerald-100 via-white to-amber-50 sm:-mx-7 sm:-mt-7 sm:w-[calc(100%+3.5rem)]">
                {doc.imagePath ? (
                  <Image
                    src={resolveImageUrl(doc.imagePath)}
                    alt={doc.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-emerald-900/70">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-900/10 bg-white/80 shadow-sm">
                      <Stethoscope className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/15 to-transparent" />
              </div>

              <div className="relative mt-0 w-full">
                <h3 className="font-serif text-2xl font-bold leading-snug tracking-tight text-primary sm:text-[1.65rem]">
                  {doc.name}
                </h3>
                <p className="mt-3 text-xs font-bold uppercase leading-relaxed tracking-[0.12em] text-accent">
                  {doc.title}
                </p>
                {doc.bio && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-body-text">
                    {doc.bio}
                  </p>
                )}
                {!!doc.specialties?.length && (
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {doc.specialties.map((specialty) => (
                      <span key={specialty} className="rounded-full border border-emerald-900/10 bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-emerald-900">
                        {specialty}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-auto w-full pt-7">
                <div className="mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-emerald-900/20 to-transparent" />
                {doc.experience && (
                  <div className="mt-4 flex flex-col items-center gap-1.5 text-sm font-medium leading-relaxed text-body-text">
                    {doc.experience ? (
                      <CalendarDays className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    )}
                    <span>{doc.experience}</span>
                  </div>
                )}
                {!!doc.education?.length && (
                  <div className="mt-3 flex items-start justify-center gap-2 text-xs leading-relaxed text-slate-600">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
                    <span>{doc.education.join(', ')}</span>
                  </div>
                )}
                {doc.quote && (
                  <p className="mt-3 text-xs italic leading-relaxed text-slate-500">&quot;{doc.quote}&quot;</p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default DoctorsGrid;
