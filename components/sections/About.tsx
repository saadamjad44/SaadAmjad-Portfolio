'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Card from '@/components/ui/Card'
import { Award, Briefcase, Code, Users } from 'lucide-react'

const stats = [
  { icon: Briefcase, label: 'Years Experience', value: '5+' },
  { icon: Code, label: 'Projects Completed', value: '50+' },
  { icon: Award, label: 'Technologies', value: '20+' },
  { icon: Users, label: 'Happy Clients', value: '30+' },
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
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mx-auto rounded-full" />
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
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop"
                alt="Saad Amjad - Professional Developer"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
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
              I&apos;m a passionate full-stack developer with over 5 years of experience building
              modern web applications. My journey into development started with a curiosity about
              how things work on the web, and it quickly evolved into a career I truly love.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              I specialize in creating scalable, user-centric applications using cutting-edge
              technologies like React, Next.js, Node.js, and TypeScript. My approach combines
              technical excellence with creative problem-solving to deliver solutions that not
              only work flawlessly but also provide exceptional user experiences.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              What drives me is the opportunity to turn complex challenges into elegant solutions.
              Whether it&apos;s architecting a new feature, optimizing performance, or mentoring
              junior developers, I&apos;m committed to continuous learning and pushing the
              boundaries of what&apos;s possible.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing
              to open-source projects, or sharing knowledge with the developer community.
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
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-indigo-600" size={32} strokeWidth={2.5} />
                  </div>
                </div>
                <h3 className="text-3xl font-heading font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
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
