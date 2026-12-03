import { Chrome, Github, Linkedin } from 'lucide-react'

// TODO: เปลี่ยน href เป็นลิงก์โปรไฟล์จริง
const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com', Icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com', Icon: Github },
  { name: 'Google', href: 'https://www.google.com', Icon: Chrome },
]

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-6 bg-[#efeeeb] px-6 py-10 md:flex-row md:px-30 md:py-15">
      <div className="flex items-center gap-6">
        <p className="font-medium text-stone-600">Get in touch</p>
        <div className="flex gap-4">
          {socialLinks.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="flex size-6 items-center justify-center rounded-full bg-stone-700 text-white hover:bg-stone-500"
            >
              <Icon className="size-3.5" />
            </a>
          ))}
        </div>
      </div>

      <a href="/" className="font-medium text-stone-800 underline hover:text-stone-500">
        Home page
      </a>
    </footer>
  )
}
