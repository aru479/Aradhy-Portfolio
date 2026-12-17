import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps { badge: string; title: string; subtitle?: string; align?: 'left' | 'center'; }

export function SectionHeading({ badge, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div className={`mb-10 md:mb-14 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: .45 }}
        className={`mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[.19em] text-[#315BDC] dark:text-[#91a8ff] ${isCenter ? 'justify-center' : ''}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-[#315BDC] dark:bg-[#91a8ff]" />{badge}
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 13 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: .5, delay: .06 }}
        className="text-3xl font-extrabold leading-[1.06] tracking-[-.055em] text-stone-950 dark:text-white sm:text-4xl lg:text-[2.8rem]">{title}</motion.h2>
      {subtitle && <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: .5, delay: .12 }}
        className="mt-4 max-w-2xl text-sm leading-7 text-stone-600 dark:text-stone-400 sm:text-base">{subtitle}</motion.p>}
    </div>
  );
}
export default SectionHeading;
