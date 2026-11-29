'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, GraduationCap } from 'lucide-react'
import { about, education, experience } from '@/lib/data'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section
      id="about"
      className="py-24 px-4 bg-white dark:bg-zinc-950 border-t border-slate-100 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {about.eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            {about.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            {about.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Bio, Quick Facts, & Education */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/60 p-6 space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {about.heading}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                {about.text}
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 px-4 py-3"
                  >
                    <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
                      {fact.label}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white text-right">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 space-y-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap size={18} className="text-indigo-600 dark:text-indigo-400" />
                Education &amp; Certifications
              </h3>
              <div className="space-y-4">
                {education.map((item) => (
                  <div
                    key={item.title}
                    className="border-l-2 border-indigo-200 dark:border-indigo-900 pl-3.5"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {item.org}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <div className="lg:col-span-3 relative pl-6 border-l border-slate-200 dark:border-zinc-800 space-y-6">
            {experience.map((item, index) => (
              <motion.div
                key={`${item.company}-${item.period}`}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                className="relative rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 shadow-sm"
              >
                <span className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-indigo-600 dark:bg-indigo-400 ring-4 ring-white dark:ring-zinc-950" />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <Briefcase
                        size={17}
                        className="text-indigo-600 dark:text-indigo-400 shrink-0"
                      />
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400">
                      <Calendar size={13} />
                      {item.period}
                    </span>
                    {item.type && (
                      <span className="text-slate-500 dark:text-slate-400">
                        {item.type}
                      </span>
                    )}
                  </div>
                </div>

                {item.bullets.length > 0 && (
                  <ul className="space-y-2 mt-4">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
