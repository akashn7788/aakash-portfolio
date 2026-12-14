import { ArrowUp, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { profile } from '../data/profile'

const links = [
  { name: 'GitHub', href: profile.github, Icon: GitHubIcon, external: true },
  {
    name: 'LinkedIn',
    href: profile.linkedin,
    Icon: LinkedInIcon,
    external: true,
  },
  { name: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-surface">
      <div className="container-page flex flex-col items-center gap-6 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <a
            href="#home"
            className="text-lg font-bold tracking-tight text-white"
          >
            Aakash<span className="text-blue-500">.</span>
          </a>
          <p className="mt-1 text-sm text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {links.map(({ name, href, Icon, external }) => (
            <a
              key={name}
              href={href}
              aria-label={name}
              title={name}
              {...(external && { target: '_blank', rel: 'noreferrer' })}
              className="flex size-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Icon size={18} />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="ml-2 flex size-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-white/30 hover:text-white"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
