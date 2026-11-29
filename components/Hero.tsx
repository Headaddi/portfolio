'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react'
import { hero, profile } from '@/lib/data'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  }

  const socialLinks = [
    { icon: Github, href: profile.socials.github, label: 'GitHub' },
    { icon: Linkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: profile.socials.email, label: 'Email' },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50 dark:from-zinc-950 dark:to-zinc-900" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200/30 dark:bg-indigo-500/10 rounded-full filter blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 80, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-200/40 dark:bg-zinc-800/40 rounded-full filter blur-3xl"
          animate={{
            scale: [1, 1.25, 1],
            x: [0, -80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {hero.badge}
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-3">
          <span className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-widest">
            {hero.greeting}
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-5"
        >
          {hero.name}
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-xl md:text-2xl text-indigo-600 dark:text-indigo-400 mb-6 font-medium"
        >
          {hero.role}
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {hero.tagline}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <motion.a
            href={hero.primaryCta.href}
            className="px-8 py-3 bg-slate-900 dark:bg-indigo-600 text-white rounded-full font-medium hover:bg-slate-800 dark:hover:bg-indigo-500 transition flex items-center gap-2"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {hero.primaryCta.label}
            <ArrowRight size={18} />
          </motion.a>

          <motion.a
            href={hero.secondaryCta.href}
            download
            className="px-8 py-3 border border-slate-300 dark:border-zinc-700 rounded-full text-slate-700 dark:text-slate-200 font-medium hover:border-slate-400 dark:hover:border-zinc-500 hover:bg-white/60 dark:hover:bg-zinc-900/60 transition flex items-center gap-2"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Download size={18} />
            {hero.secondaryCta.label}
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex gap-5 justify-center"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              className="p-3 border border-slate-300 dark:border-zinc-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-500 transition"
              whileHover={{ scale: 1.1, rotate: 4 }}
              whileTap={{ scale: 0.92 }}
            >
              <social.icon size={22} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-slate-400 dark:border-zinc-600 rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-3 bg-slate-500 dark:bg-zinc-400 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
