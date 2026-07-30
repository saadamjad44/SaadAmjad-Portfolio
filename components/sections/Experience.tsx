'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Button from '@/components/ui/Button'
import { Briefcase, GraduationCap, Download } from 'lucide-react'

const experiences = [
  {
    id: 1,
    type: 'education',
    title: 'Prompt and Context Engineering — Level 1 Developer',
    company: 'Presidential Initiative for Artificial Intelligence & Computing',
    location: 'Pakistan',
    startDate: '2025',
    endDate: '2026',
    description: [
      'Completed a structured program covering prompt engineering and AI workflow design',
      'Applied learnings directly to real projects, including an AI-powered GitHub repository analyzer',
    ],
  },
  {
    id: 2,
    type: 'education',
    title: 'Web Designing Course',
    company: 'Marwa IT College',
    location: 'Habibabad, Pakistan',
    startDate: '2023',
    endDate: '2023',
    description: [
      'Learned the fundamentals of HTML, CSS, and web design principles',
      'Built the foundation that led into full-stack development with React and Node.js',
    ],
  },
  {
    id: 3,
    type: 'education',
    title: 'Intermediate of Computer Science',
    company: 'Govt. Higher Secondary School',
    location: 'Pakistan',
    startDate: '2023',
    endDate: '2025',
    description: [
      'Completed Intermediate with a focus on Computer Science — 74.5%',
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-20 md:py-32 bg-gradient-to-br bg-slate-50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-slate-900 mb-4">
            Education & Certifications
          </h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto mb-8 rounded-full" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My educational background and the certifications behind the skills I bring to every project.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-300 rounded-full" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className="w-full md:w-5/12">
                  <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                    {/* Icon */}
                    <div className="flex items-center mb-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                        exp.type === 'work'
                          ? 'bg-blue-50 group-hover:bg-blue-100'
                          : 'bg-slate-100 group-hover:bg-slate-200'
                      } transition-all duration-300`}>
                        {exp.type === 'work' ? (
                          <Briefcase className="text-blue-600" size={26} strokeWidth={2.5} />
                        ) : (
                          <GraduationCap className="text-blue-700" size={26} strokeWidth={2.5} />
                        )}
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-heading font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-blue-600 font-semibold">{exp.company}</p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="mb-4">
                      <p className="text-sm text-slate-600 font-medium">
                        {exp.location && `${exp.location} • `}
                        {exp.startDate} - {exp.endDate}
                      </p>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-slate-700 text-sm flex items-start">
                          <span className="text-blue-600 mr-2 mt-1 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-slate-900 border-4 border-white shadow-lg" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download Resume Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => window.open('/Saad_Amjad_Resume.pdf', '_blank')}
          >
            <Download size={20} className="mr-2" />
            Download Full Resume
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
