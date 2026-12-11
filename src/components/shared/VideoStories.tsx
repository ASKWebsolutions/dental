'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Sparkles, X } from 'lucide-react';
import Container from '@/components/ui/Container';
import { videoStories } from '@/data/videoStories';

interface VideoStoriesProps {
  variant: 'gallery' | 'reviews';
}

const copy = {
  gallery: {
    eyebrow: 'Clinic video gallery',
    title: 'A closer look at our clinic',
    description: 'Short videos shared with the clinic, collected in one place.',
    urdu: '',
  },
  reviews: {
    eyebrow: 'Patient video stories',
    title: 'Experiences in their own words',
    description: 'Watch the video stories shared by our patients and visitors.',
    urdu: 'مریضوں کی ویڈیو کہانیاں',
  },
} satisfies Record<VideoStoriesProps['variant'], {
  eyebrow: string;
  title: string;
  description: string;
  urdu: string;
}>;

export const VideoStories: React.FC<VideoStoriesProps> = ({ variant }) => {
  const sectionCopy = copy[variant];
  const [activeStory, setActiveStory] = useState<(typeof videoStories)[number] | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveStory(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeStory]);

  return (
    <section className="bg-emerald-950 py-16 text-white md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-100">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {sectionCopy.eyebrow}
            </span>
            <h2 className="mt-5 font-serif text-3xl font-bold leading-tight sm:text-4xl">
              {sectionCopy.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50/75 sm:text-base">
              {sectionCopy.description}
            </p>
          </div>
          {sectionCopy.urdu && (
            <p lang="ur" dir="rtl" className="font-serif text-lg text-emerald-100/90 sm:text-xl">
              {sectionCopy.urdu}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videoStories.map((story) => (
            <article
              key={story.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-lg shadow-emerald-950/20 transition-transform duration-300 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setActiveStory(story)}
                aria-label={`Open ${story.label}`}
                className="group/player relative block aspect-[4/5] w-full overflow-hidden bg-emerald-900 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <video
                  className="h-full w-full bg-black object-contain"
                  muted
                  preload="metadata"
                  playsInline
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <source src={story.src} type="video/mp4" />
                </video>
                <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover/player:bg-black/25">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-emerald-950/70 text-white shadow-xl backdrop-blur-sm transition-transform group-hover/player:scale-105">
                    <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </span>
                <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  {story.label}
                </span>
              </button>
              <div className="flex items-center justify-between gap-3 px-4 py-4">
                <h3 className="text-sm font-semibold text-white">{story.label}</h3>
                <span className="rounded-full bg-emerald-300/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-emerald-100">
                  DCIC
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>

      {activeStory && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveStory(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeStory.label}
            className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-6">
              <h3 className="text-sm font-semibold sm:text-base">{activeStory.label}</h3>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close video"
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center bg-black p-2 sm:p-4">
              <video
                key={activeStory.src}
                className="max-h-[calc(94dvh-5rem)] w-full rounded-lg object-contain sm:rounded-xl"
                src={activeStory.src}
                controls
                autoPlay
                playsInline
                preload="auto"
                aria-label={activeStory.label}
              >
                Your browser does not support the video element.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoStories;
