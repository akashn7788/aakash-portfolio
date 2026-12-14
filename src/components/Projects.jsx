import { ExternalLink, ShoppingCart, BrainCircuit } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { GitHubIcon } from './BrandIcons'

// Add a repository URL to `github` or a live URL to `demo`
// and the corresponding button appears on the card automatically.
const projects = [
  {
    id: 1,
    title: 'eMart',
    subtitle: 'Full-Stack E-commerce Application · C-DAC Team Project',
    description:
      'A full-stack e-commerce application built using ASP.NET Core Web API and React. The application provides secure authentication, product management, shopping cart functionality and order management.',
    features: [
      'JWT-based user authentication',
      'Product listing and management',
      'Shopping cart functionality',
      'Order creation and management',
    ],
    technologies: [
      'C#',
      '.NET 8',
      'ASP.NET Core Web API',
      'React',
      'SQL Server',
      'Entity Framework Core',
    ],
    icon: ShoppingCart,
    featured: true,
    github: '',
    demo: '',
  },
  {
    id: 2,
    title: 'Bug Report & User Review Matching',
    subtitle: 'MCA Academic Research Project',
    description:
      'An academic research project focused on identifying relationships between software bug reports and relevant user reviews using Natural Language Processing and similarity-based matching.',
    features: [
      'Text preprocessing and analysis',
      'Similarity-based matching',
      'Candidate matching and ranking',
      'Research-oriented implementation',
    ],
    technologies: ['Python', 'NLP', 'DeepMatcher', 'Jupyter Notebook'],
    icon: BrainCircuit,
    featured: false,
    github: '',
    demo: '',
  },
]

function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <article
      className={`card card-hover flex h-full flex-col ${
        project.featured ? 'border-blue-500/30' : ''
      }`}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="icon-box">
          <Icon size={22} />
        </div>
        {project.featured && (
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            Featured
          </span>
        )}
      </div>

      <h3 className="text-xl font-semibold text-white sm:text-2xl">
        {project.title}
      </h3>
      <p className="card-subtitle mt-1.5">{project.subtitle}</p>

      <p className="prose-body mt-4">{project.description}</p>

      <h4 className="card-label mt-6">Key Features</h4>
      <ul className="bullet-list">
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <h4 className="card-label mt-6">Technologies</h4>
      <ul className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>

      {(project.github || project.demo) && (
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GitHubIcon size={16} /> Source Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                Live Demo <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionHeader eyebrow="My work" title="Featured" accent="Projects.">
          A selection of projects showcasing my experience in backend
          development, full-stack applications and academic research.
        </SectionHeader>

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
