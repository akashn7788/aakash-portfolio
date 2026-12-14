import { GraduationCap, Award, CalendarDays, MapPin } from 'lucide-react'
import SectionHeader from './SectionHeader'

// Details taken from public/resume.pdf
const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Vellore Institute of Technology',
    location: 'Chennai',
    duration: '2022 – 2024',
    score: 'CGPA: 7.84',
    icon: GraduationCap,
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Savitribai Phule Pune University',
    duration: '2018 – 2021',
    score: 'Score: 82.16%',
    icon: GraduationCap,
  },
]

const training = [
  {
    title: 'Post Graduate Diploma in Advanced Computing (PG\u2011DAC)',
    institution: 'Centre for Development of Advanced Computing (C\u2011DAC)',
    location: 'SM-VITA, Juhu, Mumbai',
    duration: 'March 2025 – August 2025',
    icon: Award,
  },
]

const Item = ({
  icon: Icon,
  title,
  institution,
  location,
  duration,
  score,
}) => (
  <article className="card card-hover flex h-full gap-5">
    <div className="icon-box">
      <Icon size={22} />
    </div>
    <div className="min-w-0">
      <h3 className="card-title">{title}</h3>
      <p className="mt-1 text-sm font-medium text-slate-300 sm:text-base">
        {institution}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-400">
        <span className="inline-flex items-center gap-2">
          <CalendarDays size={15} className="shrink-0" /> {duration}
        </span>
        {location && (
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} className="shrink-0" /> {location}
          </span>
        )}
      </div>
      {score && <p className="tag mt-4">{score}</p>}
    </div>
  </article>
)

const Education = () => {
  return (
    <section id="education" className="section bg-surface">
      <div className="container-page">
        <SectionHeader
          eyebrow="Academic background"
          title="Education &"
          accent="Training."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {education.map((item) => (
            <Item key={item.degree} title={item.degree} {...item} />
          ))}
        </div>

        <h3 className="mt-12 mb-5 text-sm font-semibold tracking-[0.2em] text-slate-400 uppercase">
          Professional Training
        </h3>
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {training.map((item) => (
            <Item key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
