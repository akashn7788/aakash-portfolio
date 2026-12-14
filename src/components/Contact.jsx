import { Mail, MapPin, ArrowUpRight, Send, Download } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { profile } from '../data/profile'

const contactItems = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  { label: 'Location', value: profile.location, icon: MapPin },
]

const socialLinks = [
  { name: 'GitHub', href: profile.github, Icon: GitHubIcon },
  { name: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
]

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <SectionHeader
          eyebrow="Get in touch"
          title="Let's Work"
          accent="Together."
        >
          I'm open to software development opportunities, technical discussions
          and collaborations. Feel free to reach out.
        </SectionHeader>

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Contact information */}
          <div className="card flex flex-col">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              Let's Connect
            </h3>
            <p className="prose-body mt-3">
              Whether you have a job opportunity, a project idea or simply want
              to connect, I'd be happy to hear from you.
            </p>

            <ul className="mt-8 space-y-5">
              {contactItems.map(({ label, value, href, icon: Icon }) => (
                <li key={label} className="flex items-center gap-4">
                  <div className="icon-box">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="font-medium break-all text-white transition-colors hover:text-blue-400"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <div className="border-t border-white/10 pt-6">
                <p className="mb-4 text-sm font-medium text-slate-400">
                  Find me on
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Icon size={16} />
                      {name}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="card flex flex-col justify-center border-blue-500/30 bg-blue-500/[0.06]">
            <div className="icon-box mb-6 size-12 bg-blue-500/15">
              <Send size={22} />
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Have an opportunity?
            </h3>
            <p className="prose-body mt-3 mb-8">
              I'm particularly interested in .NET development, backend
              engineering and building scalable software applications.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=Software%20Developer%20Opportunity`}
                className="btn btn-primary"
              >
                Say Hello <ArrowUpRight size={18} />
              </a>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="btn btn-secondary"
              >
                <Download size={18} /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
