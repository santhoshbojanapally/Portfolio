import { LuArrowUpRight, LuDownload } from 'react-icons/lu'
import { Heading } from './Shared'
import { profile, skills } from '../Data/profile'
import portrait from '../assets/portrait.webp'

export default function About() {
  return (
    <section className="section container" id="About" aria-label="About me">
      <Heading>About me</Heading>
      <div className="bio">
        <div className="portrait">
          <img fetchPriority="low" src={portrait} width="680" height="744" alt={profile.name} />
        </div>
        <div className="bio-content">
          <h3>Hi, I’m {profile.name}.</h3>
          <p>
            I build full-stack applications with React, Node.js and MongoDB. At ASU, I’m studying
            how to process data at scale and how to test the software that handles it.
          </p>
          <p id="Coding-Profiles">
            Outside of coursework, I practice competitive programming. I’ve solved over 1,100
            problems on LeetCode and earned the Knight badge with a peak contest rating of 1,888.
          </p>
          <div className="bio-links">
            <a href={profile.leetcode} className="text-link" target="_blank" rel="noreferrer">
              LeetCode profile <LuArrowUpRight />
            </a>
            <a
              href={profile.resume}
              className="text-link"
              id="Resume"
              download="Santhosh_Bojanapally_Resume.pdf"
            >
              Download resume <LuDownload />
            </a>
          </div>
        </div>
      </div>
      <div className="skills" id="Skills">
        {skills.map(([group, ...items]) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul className="tags">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
