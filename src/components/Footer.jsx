import { Chrome, Github, Linkedin } from 'lucide-react'

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com', Icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com', Icon: Github },
  { name: 'Google', href: 'https://www.google.com', Icon: Chrome },
]

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-6 border-t border-white/10 bg-black/60 px-6 backdrop-blur-md py-10 md:flex-row md:px-30 md:py-15">
      <div className="flex items-center gap-6">
        <p className="font-medium text-stone-300">Get in touch</p>
        <div className="flex gap-4">
          {socialLinks.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="flex size-6 items-center justify-center rounded-full bg-stone-200 text-stone-900 transition-colors hover:bg-emerald-400"
            >
              <Icon className="size-3.5" />
            </a>
          ))}
        </div>
      </div>

      <a href="/" className="font-medium text-stone-50 underline hover:text-emerald-300">
        Home page
      </a>
    </footer>
  )
}
