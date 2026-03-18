"use client";

import { motion } from "framer-motion";

export default function VideoPlayer({ videos }) {
  return (
    <section className="w-full">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-800 dark:text-gray-100 md:text-3xl">
        Wedding Videos
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <video
              controls
              preload="metadata"
              poster={video.poster}
              className="w-full rounded-2xl shadow-lg"
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
