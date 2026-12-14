import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { navLinks, profile } from '../data/profile'
import useActiveSection from '../hooks/useActiveSection'

const sectionIds = navLinks.map((link) => link.id)

const socialLinks = [
  { name: 'GitHub', href: profile.github, Icon: GitHubIcon },
  { name: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  const closeMenu = () => setIsOpen(false)

  // Close the mobile menu on Escape or when resizing up to desktop.
  useEffect(() => {
    if (!isOpen) return

    const onKey = (e) => e.key === 'Escape' && setIsOpen(false)
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = (e) => e.matches && setIsOpen(false)

    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [isOpen])

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-page/95 backdrop-blur-xl"
    >
      <div className="container-page flex h-nav items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-white"
        >
          Aakash<span className="text-blue-500">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/5 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          {socialLinks.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className="flex size-9 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Icon size={18} />
            </a>
          ))}
          <a href="#contact" className="btn btn-primary btn-sm ml-2">
            Let's Talk
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="-mr-2 flex size-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/5 lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        inert={!isOpen}
      >
        <div className="overflow-hidden">
          <div className="container-page border-t border-white/10 py-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={closeMenu}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-white/5 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-muted rounded-md px-3 py-2"
                >
                  <Icon size={16} />
                  {name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="btn btn-primary btn-sm ml-auto"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
