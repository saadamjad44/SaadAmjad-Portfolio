import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Saad Amjad - Full-Stack Developer Portfolio',
    short_name: 'Saad Amjad',
    description: 'Portfolio of Saad Amjad, a full-stack developer specializing in modern web technologies.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F5F5F5',
    theme_color: '#3B82F6',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
