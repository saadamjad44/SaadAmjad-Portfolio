'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Card from '@/components/ui/Card'
import { Award, Sparkles, Code, GraduationCap } from 'lucide-react'

const stats = [
  { icon: Code, label: 'Projects Built', value: '4+' },
  { icon: Award, label: 'Certifications', value: '2' },
  { icon: Sparkles, label: 'Technologies', value: '10+' },
  { icon: GraduationCap, label: 'Currently Learning', value: 'AI Agents' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-slate-900 opacity-10 group-hover:opacity-0 transition-opacity duration-500"></div>
              <Image
                src="/SAADAMJAD.jpeg"
                alt="Saad Amjad - Professional Developer"
                fill
                className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg text-slate-700 leading-relaxed">
              I&apos;m a full-stack developer with a focus on React.js and Node.js. My journey
              into development started with a curiosity about how things work on the web, and
              it's grown into a genuine passion for building complete, working products.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              I&apos;ve built projects ranging from a full-stack e-commerce platform to an
              AI-powered repository analyzer, and I completed a Web Designing course at Marwa
              IT College as well as a Prompt &amp; Context Engineering program with the
              Presidential Initiative for AI &amp; Computing.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Right now I&apos;m deepening my skills in AI tool integration, including
              agent-based development with the Claude Agent SDK, while continuing to build and
              ship full-stack projects.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              I&apos;m actively looking for freelance and remote opportunities where I can
              contribute, learn fast, and grow as a developer.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} hover className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-blue-600" size={32} strokeWidth={2.5} />
                  </div>
                </div>
                <h3 className="text-3xl font-heading font-bold text-slate-900 mb-2">
                  {stat.value}
                </h3>
                <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
              </Card>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
