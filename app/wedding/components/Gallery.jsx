"use client";

import { motion } from "framer-motion";
import Carousel from "./Carousel";

export default function Gallery({ gallery, onImageClick }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-gray-800 dark:text-gray-100 md:text-3xl">
        {gallery.title}
      </h2>
      <Carousel
        images={gallery.images}
        onImageClick={(index) => onImageClick?.(gallery.images, index)}
      />
    </motion.section>
  );
}
