import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { profile } from '../data/profile'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden pt-nav lg:min-h-[100svh]"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 size-[28rem] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="container-page grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:py-24">
        {/* Profile photo */}
        <div className="flex justify-center lg:order-last">
          <img
            src="/profile.webp"
            alt="Portrait of Aakash Nerkar"
            width="720"
            height="720"
            fetchPriority="high"
            className="size-44 rounded-3xl border border-white/10 object-cover shadow-2xl shadow-blue-950/40 sm:size-56 lg:size-80 xl:size-[22rem]"
          />
        </div>

        {/* Intro */}
        <div className="text-center lg:text-left">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-1.5 text-xs font-medium text-emerald-400 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            Open to Software Developer Opportunities
          </p>

          <p className="mb-3 text-base font-medium text-blue-400 sm:text-lg">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Aakash <span className="text-slate-500">Nerkar.</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl">
            Software Developer · .NET &amp; C#
          </p>

          <p className="prose-body mx-auto mt-5 max-w-xl sm:text-lg lg:mx-0">
            I build software solutions using C#, .NET, SQL Server and modern web
            technologies. Interested in enterprise systems, backend development
            and creating practical applications.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="link-muted"
            >
              <GitHubIcon size={17} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-muted"
            >
              <LinkedInIcon size={17} /> LinkedIn
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="link-muted"
            >
              <FileText size={17} /> Resume
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator (desktop only) */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-500 transition-colors hover:text-white lg:block"
      >
        <ArrowDown size={22} className="motion-safe:animate-bounce" />
      </a>
    </section>
  )
}

export default Hero
