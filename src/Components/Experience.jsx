import { LuBriefcaseBusiness, LuGraduationCap } from 'react-icons/lu'
import { Heading } from './Shared'

const history = [
  {
    title: 'Capstone grader',
    organization: 'School of Computing and Augmented Intelligence, ASU',
    date: 'Aug 2025 – Present',
    detail:
      'I review sprint deliverables for industry-sponsored student projects. I give teams feedback on backlog priorities, architecture decisions, test plans and the risks they flag for sponsors.',
    Icon: LuBriefcaseBusiness,
  },
  {
    title: 'MS in Computer Science',
    organization: 'Arizona State University',
    date: 'Jan 2025 – 2027 (expected)',
    grade: '3.8 / 4.0 GPA',
    detail:
      'Coursework includes data processing at scale, statistical machine learning, mobile computing, information security and software testing.',
    Icon: LuGraduationCap,
  },
  {
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'National Institute of Technology Raipur',
    date: 'Jul 2020 – Jul 2024',
    grade: '3.0 / 4.0 GPA',
    detail:
      'I studied algorithms, operating systems, computer networks, databases and distributed systems.',
    Icon: LuGraduationCap,
  },
]

export default function Experience() {
  return (
    <section className="section container" id="Experience" aria-label="Experience and education">
      <Heading>Experience & education</Heading>
      <ol className="timeline">
        {history.map((item, index) => {
          const { title, organization, date, grade, detail, Icon } = item
          return (
            <li key={title} id={index === 1 ? 'Education' : undefined}>
              <div className="history-icon">
                <Icon />
              </div>
              <div className="history-item">
                <h3>{title}</h3>
                <strong>{organization}</strong>
                <p>{detail}</p>
              </div>
              <div className="history-data mono">
                {date}
                {grade && <span>{grade}</span>}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
