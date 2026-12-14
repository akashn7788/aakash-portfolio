import { Code2, Database, Server, Wrench, Network } from 'lucide-react'
import SectionHeader from './SectionHeader'

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['C#', 'C++', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frameworks & Technologies',
    icon: Server,
    skills: [
      '.NET 8',
      'ASP.NET Core Web API',
      '.NET Framework 4.8',
      'Entity Framework Core',
      'React',
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['SQL Server', 'MySQL', 'ExtremeDB'],
  },
  {
    title: 'Messaging & Protocols',
    icon: Network,
    skills: ['MSMQ', 'LBM', 'TCP'],
  },
  {
    title: 'Tools & Concepts',
    icon: Wrench,
    skills: ['Git', 'Visual Studio 2022', 'REST APIs', 'JWT Authentication'],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <SectionHeader
          eyebrow="My technical expertise"
          title="Skills &"
          accent="Technologies."
        >
          Technologies and tools I've worked with through professional
          experience, academic projects and continuous learning.
        </SectionHeader>

        {/* 6-column grid on desktop: 3 cards on the first row, 2 wider cards
            on the second, so 5 groups fill the width with no empty slot. */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {skillGroups.map(({ title, icon: Icon, skills }, i) => (
            <article
              key={title}
              className={`card card-hover ${
                i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              } ${i === skillGroups.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''}`}
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <h3 className="card-title">{title}</h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
