import { GraduationCap, BriefcaseBusiness, Code2, MapPin } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { profile } from '../data/profile'

const highlights = [
  {
    icon: BriefcaseBusiness,
    title: 'Enterprise Experience',
    description:
      'Exposure to exchange technology, in-memory databases and trading systems.',
  },
  {
    icon: Code2,
    title: 'Backend Development',
    description:
      'Hands-on work with C#, ASP.NET Core, SQL Server and REST APIs.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Background',
    description:
      'MCA graduate with a foundation in computer science and software development.',
  },
]

const About = () => {
  return (
    <section id="about" className="section bg-surface">
      <div className="container-page">
        <SectionHeader eyebrow="Get to know me" title="About" accent="Me." />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="mb-5 text-xl font-semibold leading-snug text-slate-100 sm:text-2xl">
              Software Developer passionate about building practical solutions.
            </h3>

            <div className="prose-body space-y-4">
              <p>
                I'm Aakash Nerkar, a Software Developer based in Mumbai,
                Maharashtra, with a Master of Computer Applications from Vellore
                Institute of Technology.
              </p>
              <p>
                My professional experience includes working with C# and C++ on
                enterprise exchange technology systems, particularly in-memory
                database components using ExtremeDB.
              </p>
              <p>
                I also enjoy backend and full-stack development. I've built an
                e-commerce application using ASP.NET Core Web API, React and SQL
                Server, and I'm continuously improving my problem-solving and
                software engineering skills.
              </p>
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-300">
              <MapPin size={18} className="text-blue-400" />
              {profile.location}
            </p>
          </div>

          <ul className="space-y-4">
            {highlights.map(({ icon: Icon, title, description }) => (
              <li key={title} className="card card-hover flex gap-5">
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <div>
                  <h4 className="card-title mb-1.5">{title}</h4>
                  <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
