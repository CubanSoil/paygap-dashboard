"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Gallery from "./components/Gallery";
import VideoPlayer from "./components/VideoPlayer";
import Lightbox from "./components/Lightbox";

const galleries = [
  {
    title: "Preparation",
    images: [
      { src: "/images/wedding/preparation/venue-sign.jpg", alt: "Dongala Boutique Hotel venue" },
      { src: "/images/wedding/preparation/rings.jpg", alt: "Wedding rings" },
      { src: "/images/wedding/preparation/bridal-shoes.jpg", alt: "Bridal shoes" },
      { src: "/images/wedding/preparation/bride-makeup.jpg", alt: "Bride getting ready" },
      { src: "/images/wedding/preparation/bridesmaids.jpg", alt: "Bride with bridesmaids" },
      { src: "/images/wedding/preparation/groom-getting-ready.jpg", alt: "Groom getting ready" },
    ],
  },
  {
    title: "Ceremony",
    images: [
      { src: "/images/wedding/ceremony/officiant.jpg", alt: "Wedding officiant" },
      { src: "/images/wedding/ceremony/rings-exchange.jpg", alt: "Ring exchange" },
      { src: "/images/wedding/ceremony/couple-at-altar.jpg", alt: "Couple at the altar" },
      { src: "/images/wedding/ceremony/wedding-cake.jpg", alt: "Wedding cake" },
      { src: "/images/wedding/ceremony/couple-seated.jpg", alt: "Couple seated together" },
      { src: "/images/wedding/ceremony/couple-at-banner.jpg", alt: "Sethu and Thobeka at wedding banner" },
    ],
  },
  {
    title: "Reception",
    images: [
      { src: "/images/wedding/reception/speech.jpg", alt: "Speech at reception" },
      { src: "/images/wedding/reception/bride-at-reception.jpg", alt: "Bride at reception" },
      { src: "/images/wedding/reception/couple-with-friends.jpg", alt: "Couple celebrating with friends" },
      { src: "/images/wedding/reception/couple-at-banner-night.jpg", alt: "Couple at wedding banner" },
      { src: "/images/wedding/reception/groomsmen.jpg", alt: "Groomsmen group photo" },
      { src: "/images/wedding/reception/couple-celebration.jpg", alt: "Couple celebration" },
    ],
  },
  {
    title: "Traditional Celebration",
    images: [
      { src: "/images/wedding/celebration/traditional-ceremony.jpg", alt: "Traditional ceremony" },
      { src: "/images/wedding/celebration/traditional-dancing.jpg", alt: "Traditional dancing" },
      { src: "/images/wedding/celebration/celebration-group.jpg", alt: "Group celebration" },
      { src: "/images/wedding/celebration/lobola-gathering.jpg", alt: "Lobola gathering" },
      { src: "/images/wedding/celebration/family-moment.jpg", alt: "Family moment" },
      { src: "/images/wedding/celebration/joyful-celebration.jpg", alt: "Joyful celebration" },
    ],
  },
];

const videos = [
  { src: "/videos/wedding/video1.mp4", poster: "/images/wedding/ceremony/couple-at-altar.jpg" },
  { src: "/videos/wedding/video2.mp4", poster: "/images/wedding/reception/couple-with-friends.jpg" },
  { src: "/videos/wedding/video3.mp4", poster: "/images/wedding/celebration/traditional-ceremony.jpg" },
];

export default function WeddingPage() {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (images, index) => {
    setLightbox({ images, index });
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-rose-50 via-white to-rose-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center px-4 py-20 text-center md:py-32"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white md:text-6xl"
        >
          Sethu & Thobeka
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400"
        >
          A celebration of love, joy, and togetherness — 07 October 2023
        </motion.p>
      </motion.section>

      {/* Galleries */}
      <div className="mx-auto max-w-5xl space-y-16 px-4 pb-16">
        {galleries.map((gallery, i) => (
          <Gallery key={i} gallery={gallery} onImageClick={openLightbox} />
        ))}

        {/* Videos */}
        <VideoPlayer videos={videos} />
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </main>
  );
}
