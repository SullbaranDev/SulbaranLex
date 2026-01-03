"use client";
import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from "../Buttons/Button/Button";



const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    title: "Build better products",
    description: "Launch faster with a modern and scalable platform",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    title: "Designed for growing teams",
    description: "Collaborate, manage and scale with confidence",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    title: "Everything in one place",
    description: "All your workflows unified in a single platform",
  },
];

const Carrousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <section className="relative h-[90vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
                key={slides[current].id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
            >
                {/* Background with parallax */}
                <motion.div
                initial={{ y: 0 }}
                animate={{ y: -30 }}
                transition={{ duration: 3, ease: "easeOut" }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slides[current].image})` }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content */}
                <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-6 text-white">
                    <motion.h1
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-6xl font-bold mb-6"
                    >
                    {slides[current].title}
                    </motion.h1>

                    <motion.p
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl max-w-xl mb-8"
                    >
                    {slides[current].description}
                    </motion.p>

                    <div className="flex gap-4">
                    <Button>Start Free Trial</Button>
                    <Button variant="secondary">Learn More</Button>
                    </div>
                </div>
                </div>
            </motion.div>
            </AnimatePresence>
        </section>
      </>
  )
}

export default Carrousel