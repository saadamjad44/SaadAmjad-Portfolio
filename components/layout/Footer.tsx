import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: 'https://github.com/saadamjad44', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/saad-amjad-5922b63a9/', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/saadamjad', label: 'Twitter' },
    { icon: Mail, href: 'mailto:saadamjad.mah@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex space-x-6">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-all duration-300 hover:scale-125 hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <Icon size={24} />
                </a>
              )
            })}
          </div>

          {/* Copyright */}
          <div className="text-center text-slate-400 text-sm">
            <p className="font-medium">© {currentYear} Saad Amjad. All rights reserved.</p>
            <p className="mt-2">
              Photos by various photographers on{' '}
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 transition-colors hover:underline"
              >
                Unsplash
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
