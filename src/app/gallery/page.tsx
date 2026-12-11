import type { Metadata } from 'next';
import React from 'react';
import GalleryHero from '@/components/sections/gallery/GalleryHero';
import GalleryGrid from '@/components/sections/gallery/GalleryGrid';
import GalleryCTA from '@/components/sections/gallery/GalleryCTA';
import VideoStories from '@/components/shared/VideoStories';
import { getGalleryItems } from '@/lib/gallery';

export const metadata: Metadata = {
  title: 'Transformation Portfolio - Before & After Cases',
  description:
    'Witness the cosmetic smile makeovers, dental implants transformations, and orthodontic alignment cases completed at Dental Cosmetics & Implant Centre.',
};

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <>
      <GalleryHero />
      <VideoStories variant="gallery" />
      <GalleryGrid initialItems={items} />
      <GalleryCTA />
    </>
  );
}
