export interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  category: 'Web Apps' | 'Mobile' | 'Full-Stack'
  liveUrl?: string
  githubUrl?: string
}

export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export interface Experience {
  id: number
  type: 'work' | 'education'
  title: string
  company: string
  location?: string
  startDate: string
  endDate: string
  description: string[]
  logo?: string
}

export interface Stat {
  label: string
  value: string
}
