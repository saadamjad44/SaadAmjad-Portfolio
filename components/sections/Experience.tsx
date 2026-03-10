'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Button from '@/components/ui/Button'
import { Briefcase, GraduationCap, Download } from 'lucide-react'

const experiences = [
  {
    id: 1,
    type: 'work',
    title: 'Senior Full-Stack Developer',
    company: 'Tech Innovations Inc.',
    location: 'Islamabad, Pakistan',
    startDate: '2023',
    endDate: 'Present',
    description: [
      'Led development of microservices architecture serving 1M+ users, improving system scalability by 300%',
      'Architected and implemented real-time features using WebSockets and Redis, reducing latency by 60%',
      'Mentored team of 5 junior developers, establishing code review practices and development standards',
      'Spearheaded migration from monolithic to serverless architecture on AWS, reducing infrastructure costs by 40%',
    ],
  },
  {
    id: 2,
    type: 'work',
    title: 'Full-Stack Developer',
    company: 'Digital Solutions Co.',
    location: 'Karachi, Pakistan',
    startDate: '2021',
    endDate: '2023',
    description: [
      'Built and maintained 15+ client-facing web applications using React, Next.js, and Node.js',
      'Implemented CI/CD pipelines with GitHub Actions, reducing deployment time by 70%',
      'Optimized database queries and API endpoints, improving application performance by 50%',
      'Collaborated with design team to create responsive, accessible interfaces following WCAG 2.1 standards',
    ],
  },
  {
    id: 3,
    type: 'work',
    title: 'Junior Developer',
    company: 'StartUp Labs',
    location: 'Lahore, Pakistan',
    startDate: '2019',
    endDate: '2021',
    description: [
      'Developed frontend components and features for SaaS platform using React and TypeScript',
      'Integrated third-party APIs including Stripe, SendGrid, and AWS S3',
      'Participated in agile development process with daily standups and sprint planning',
      'Wrote comprehensive unit and integration tests achieving 85% code coverage',
    ],
  },
  {
    id: 4,
    type: 'education',
    title: 'Bachelor of Science in Computer Science',
    company: 'National University of Sciences and Technology (NUST)',
    location: 'Islamabad, Pakistan',
    startDate: '2015',
    endDate: '2019',
    description: [
      'Graduated with Honors (CGPA: 3.8/4.0)',
      'Specialized in Software Engineering and Web Development',
      'Completed final year project: Real-time collaborative code editor',
      'Active member of ACM Student Chapter and Hackathon organizer',
    ],
  },
  {
    id: 5,
    type: 'education',
    title: 'Professional Certifications',
    company: 'Online Learning Platforms',
    location: 'Online',
    startDate: '2020',
    endDate: '2024',
    description: [
      'AWS Certified Solutions Architect - Associate (Amazon Web Services)',
      'Full-Stack Web Development Specialization (Coursera - Hong Kong University)',
      'React - The Complete Guide (Udemy - Maximilian Schwarzmüller)',
      'MongoDB for Developers (MongoDB University)',
      'Google Cloud Professional Cloud Architect (Google Cloud)',
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-20 md:py-32 bg-gradient-to-br from-slate-50 to-purple-50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Experience & Education
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mx-auto mb-8 rounded-full" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My professional journey and educational background in software development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-full" />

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
                          ? 'bg-gradient-to-br from-indigo-100 to-purple-100 group-hover:from-indigo-200 group-hover:to-purple-200'
                          : 'bg-gradient-to-br from-purple-100 to-pink-100 group-hover:from-purple-200 group-hover:to-pink-200'
                      } transition-all duration-300`}>
                        {exp.type === 'work' ? (
                          <Briefcase className="text-indigo-600" size={26} strokeWidth={2.5} />
                        ) : (
                          <GraduationCap className="text-purple-600" size={26} strokeWidth={2.5} />
                        )}
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-heading font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-indigo-600 font-semibold">{exp.company}</p>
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
                          <span className="text-indigo-600 mr-2 mt-1 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-4 border-white shadow-lg" />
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
