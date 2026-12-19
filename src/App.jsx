import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, BriefcaseBusiness, ExternalLink,
  GitBranch, Mail, Menu, X,
} from 'lucide-react'
import { portfolio, projects } from './data/portfolioData'

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

const selectedIds = ['tixr-pulse', 'player-retention', 'SquadTrip']

function PaintMark({ tone = 'blue', className = '' }) {
  return <span className={`paint-mark paint-${tone} ${className}`} aria-hidden="true"><i /><b /></span>
}

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Vivienne Gunadhi, back to top">Vivienne Gunadhi</a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        <a href="#work" onClick={() => setOpen(false)}>Work</a>
        <a href="#practice" onClick={() => setOpen(false)}>Practice</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <button className="menu-button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Hero() {
  const { profile } = portfolio
  return (
    <section id="top" className="hero section-shell">
      <motion.div {...reveal} className="hero-title-wrap">
        <h1>Product analytics<br />with a <em>point of view.</em></h1>
        <PaintMark tone="blue" className="hero-stroke" />
      </motion.div>
      <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }} className="hero-foot">
        <p>I study how people choose, engage, and return—then turn the evidence into clearer product decisions.</p>
        <div className="availability"><span className="status-dot" />{profile.availability}</div>
      </motion.div>
      <a className="scroll-cue" href="#work">Selected work <ArrowDownRight size={17} /></a>
    </section>
  )
}

function SelectedWork({ onOpen }) {
  const selected = selectedIds.map(id => projects.find(project => project.id === id)).filter(Boolean)
  const questions = {
    'tixr-pulse': 'Where should a ticketing platform expand next?',
    'player-retention': 'Who returns after the first week?',
    SquadTrip: 'How do groups move from maybe to booked?',
  }
  const disciplines = {
    'tixr-pulse': 'Product strategy',
    'player-retention': 'Product analytics',
    SquadTrip: 'Product prototype',
  }
  const tones = ['blue', 'red', 'green']

  return (
    <section id="work" className="section-shell work-section">
      <div className="section-kicker"><span>Selected work</span><small>Three questions worth opening</small></div>
      <div className="selected-list">
        {selected.map((project, index) => (
          <motion.button {...reveal} type="button" className="selected-row" key={project.id} onClick={() => onOpen(project)}>
            <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
            <strong>{project.title}</strong>
            <em>{questions[project.id]}</em>
            <small>{disciplines[project.id]} · {project.year}</small>
            <PaintMark tone={tones[index]} />
            <ArrowRight className="row-arrow" size={21} />
          </motion.button>
        ))}
      </div>
    </section>
  )
}

function Practice() {
  return (
    <section id="practice" className="section-shell practice-section">
      <motion.div {...reveal} className="practice-heading">
        <div>
          <p className="section-label">The practice</p>
          <h2>Evidence, judgment,<br />and a willingness to revise.</h2>
        </div>
        <PaintMark tone="red" className="practice-paint" />
      </motion.div>
      <motion.div {...reveal} className="principles">
        <article><span>01</span><h3>Find the real question</h3><p>I translate broad business problems into decisions that data can meaningfully support.</p></article>
        <article><span>02</span><h3>Make the model legible</h3><p>I keep assumptions traceable and communicate what the analysis can—and cannot—prove.</p></article>
        <article><span>03</span><h3>Turn signal into action</h3><p>The work is complete when a stakeholder knows what to prioritize, test, or change next.</p></article>
      </motion.div>
    </section>
  )
}

function Archive({ onOpen }) {
  const archive = useMemo(() => projects.filter(project => !selectedIds.includes(project.id)), [])
  return (
    <section className="archive-section section-shell">
      <div className="section-kicker"><span>Project archive</span><small>{archive.length} additional studies & prototypes</small></div>
      <div className="archive-list">
        {archive.map(project => (
          <button type="button" key={project.id} onClick={() => onOpen(project)}>
            <span>{project.title}</span><small>{project.category}</small><time>{project.year}</time><ArrowRight size={16} />
          </button>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-shell about-grid">
        <motion.div {...reveal} className="portrait-wrap">
          <img src="/profile-website.jpg" alt={`${portfolio.profile.name}, product analyst and strategist`} />
          <PaintMark tone="green" />
        </motion.div>
        <motion.div {...reveal} className="about-copy">
          <p className="section-label">About Vivienne</p>
          <h2>Analytics with cultural curiosity.</h2>
          {portfolio.about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div className="skill-list">{portfolio.about.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          <div className="personal-notes">
            <div><small>Outside the model</small><p>Dancing, reading, podcasts, and keeping a close eye on film and consumer culture.</p></div>
            <div><small>Community</small><p>Interested in supporting Kitten Rescue LA.</p></div>
          </div>
          {portfolio.about.letterboxd?.url && <a className="text-link" href={portfolio.about.letterboxd.url} target="_blank" rel="noreferrer">What I’m watching <ExternalLink size={14} /></a>}
        </motion.div>
      </div>
    </section>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const listener = event => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', listener)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', listener) }
  }, [onClose])

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.aside className="project-modal" aria-modal="true" role="dialog" aria-label={`${project.title} case study`} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 290, damping: 32 }} onMouseDown={event => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close project"><X /></button>
        <div className="modal-cover">
          {project.image ? <img src={project.image} alt="" /> : <PaintMark tone="blue" />}
        </div>
        <div className="modal-content">
          <div className="modal-meta"><span>{project.category}</span><span>{project.year} · {project.status}</span></div>
          <h2>{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle}</p>
          <div className="modal-metrics">{project.impact.map(item => <div key={item.label}><strong>{item.value}</strong><small>{item.label}</small></div>)}</div>
          <div className="case-section"><span>Question</span><p>{project.problem}</p></div>
          <div className="case-section"><span>Evidence</span><p>{project.methodology}</p></div>
          <div className="case-section"><span>Decision</span><ul>{project.findings.map(finding => <li key={finding}>{finding}</li>)}</ul></div>
          <div className="modal-tech">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
          {project.links.length > 0 && <div className="modal-links">{project.links.map(link => <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.label}<ExternalLink size={15} /></a>)}</div>}
        </div>
      </motion.aside>
    </motion.div>
  )
}

function Contact() {
  const { profile } = portfolio
  return (
    <section id="contact" className="contact-section">
      <div className="section-shell contact-grid">
        <div><p className="section-label">Start a conversation</p><h2>Have a question<br />worth opening?</h2></div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><Mail />Email me <ArrowRight /></a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness />LinkedIn <ArrowRight /></a>
          <a href={profile.social.github} target="_blank" rel="noreferrer"><GitBranch />GitHub <ArrowRight /></a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="section-shell"><span>© {new Date().getFullYear()} {portfolio.profile.name}</span><span>Los Angeles · Product analytics & strategy</span><a href="#top">Back to top ↑</a></footer>
}

export default function App() {
  const [selected, setSelected] = useState(null)
  return <><Nav /><main><Hero /><SelectedWork onOpen={setSelected} /><Practice /><Archive onOpen={setSelected} /><About /><Contact /></main><Footer /><AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence></>
}
