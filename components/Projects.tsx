'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { contact, projectFilters, projects, type Project } from '@/lib/data'
import { Github, ExternalLink, Layers, ArrowUpRight } from 'lucide-react'

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })
  const [activeCategory, setActiveCategory] = useState<'All' | Project['category']>('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="py-24 px-4 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Selected Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            A selection of web and mobile products I&apos;ve built and shipped
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {projectFilters.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === category
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group rounded-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-zinc-900/60 shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              {/* Visual Header */}
              <div className="relative h-44 bg-gradient-to-br from-slate-100 via-indigo-50/70 to-slate-200 dark:from-zinc-900 dark:via-indigo-950/40 dark:to-zinc-800 overflow-hidden p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/80 dark:bg-zinc-950/80 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-zinc-700/80">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.badge && (
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-white/80 dark:bg-zinc-950/80 border border-slate-200/80 dark:border-zinc-700/80 text-slate-600 dark:text-slate-300">
                        {project.badge}
                      </span>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-2 rounded-full bg-white/85 dark:bg-zinc-950/85 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={project.linkLabel}
                        className="p-2 rounded-full bg-white/85 dark:bg-zinc-950/85 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                  <div className="p-2.5 rounded-xl bg-white/80 dark:bg-zinc-950/70 border border-slate-200/70 dark:border-zinc-700/70 shrink-0">
                    <Layers size={20} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
                    {project.stack}
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline shrink-0"
                      >
                        {project.linkLabel}
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 mb-5">
                    {project.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-zinc-800">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-zinc-800/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View More */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35 }}
        >
          <motion.a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-slate-300 dark:border-zinc-700 rounded-full text-slate-700 dark:text-slate-200 font-medium hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-500 transition"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View GitHub profile
            <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
