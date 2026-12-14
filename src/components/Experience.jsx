import { Database, Code2, CalendarDays, MapPin } from 'lucide-react'
import SectionHeader from './SectionHeader'

const experiences = [
  {
    company: '63 Moons Technologies Limited',
    role: 'Trainee Software Engineer',
    duration: 'September 2025 – Present',
    location: 'Mumbai, India',
    current: true,
    description:
      'Working in the Exchange Technology department on enterprise systems supporting exchange and commodity market operations.',
    technologies: [
      'C#',
      'C++',
      '.NET Framework 4.8',
      'ExtremeDB',
      'MSMQ',
      'SQL Server',
      'LBM',
      'TCP',
    ],
    highlights: [
      'Working with an in-memory database component built around ExtremeDB.',
      'Understanding and working with C# and C++ integration through wrapper components.',
      'Working with MSMQ-based recovery file processing and message handling.',
      'Exploring static and real-time market data workflows and database procedures.',
      'Performing debugging, component-level testing and issue analysis.',
    ],
    icon: Database,
  },
  {
    company: 'Bilateral Solutions Pvt. Ltd.',
    role: 'Python Developer Intern',
    duration: 'December 2023 – July 2024',
    location: 'Mandi, Himachal Pradesh, India',
    current: false,
    description:
      'Worked as a Python Developer Intern, gaining practical exposure to Python web development and deployment.',
    technologies: ['Python', 'Django', 'Nginx'],
    highlights: [
      'Worked with Python and Django application development.',
      'Gained experience in debugging and application maintenance.',
      'Gained exposure to application deployment using Nginx.',
    ],
    icon: Code2,
  },
]

const Experience = () => {
  return (
    <section id="experience" className="section bg-surface">
      <div className="container-page">
        <SectionHeader
          eyebrow="Career journey"
          title="Professional"
          accent="Experience."
        >
          My professional journey, technical exposure and experience in building
          and understanding software systems.
        </SectionHeader>

        <ol className="relative ml-1.5 space-y-8 border-l border-blue-500/25 sm:ml-2">
          {experiences.map((exp) => {
            const Icon = exp.icon

            return (
              <li key={exp.company} className="relative pl-6 sm:pl-10">
                {/* Timeline dot (centred on the 1px line) */}
                <span
                  aria-hidden="true"
                  className="absolute top-9 -left-[7.5px] size-3.5 rounded-full border-[3px] border-surface bg-blue-500 ring-1 ring-blue-500/40 sm:top-11"
                />

                <article className="card card-hover">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex gap-4">
                      <div className="icon-box">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white sm:text-xl">
                          {exp.company}
                        </h3>
                        <p className="card-subtitle mt-1">{exp.role}</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-sm text-slate-400 md:items-end md:text-right">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={15} className="shrink-0" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={15} className="shrink-0" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {exp.current && (
                    <span className="mt-4 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                      Currently working here
                    </span>
                  )}

                  <p className="prose-body mt-5">{exp.description}</p>

                  <h4 className="card-label mt-6">
                    Key Responsibilities &amp; Exposure
                  </h4>
                  <ul className="bullet-list">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <h4 className="card-label">Technologies</h4>
                    <ul className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
