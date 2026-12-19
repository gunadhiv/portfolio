import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, BriefcaseBusiness, ExternalLink,
  GitBranch, Mail, Menu, Pause, Play, X,
} from 'lucide-react'
import { portfolio, projects } from './data/portfolioData'

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

const selectedIds = ['tixr-pulse', 'wetrip', 'player-retention']
const metricLabels = { observed: 'Observed outcome', model: 'Model result', scope: 'Scope metric' }
const archiveGroups = {
  Products: ['fantuan-membership', 'beautiq', 'onebasa', 'ysl-presence', 'shopami'],
  Analytics: ['film-risk', 'xr-surgery', 'tiktok-regression', 'tuneworks', 'patient-segmentation', 'RPG', 'fantuan-membership'],
  Gaming: ['clash-of-critters', 'RPG'],
  'Case comps': ['clash-of-critters', 'tixr-pulse', 'onebasa', 'cava', 'ysl-presence', 'beautiq'],
}

function PaintMark({ tone = 'blue', className = '' }) {
  return <span className={`paint-mark paint-${tone} ${className}`} aria-hidden="true"><i /><b /></span>
}

function Nav({ motionEnabled, onToggleMotion }) {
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
      <button className="motion-toggle" onClick={onToggleMotion} aria-pressed={!motionEnabled}>
        {motionEnabled ? <Pause size={13} /> : <Play size={13} />}
        Motion {motionEnabled ? 'on' : 'off'}
      </button>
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

function AboutIntro() {
  return <motion.section {...reveal} className="section-shell intro-strip" aria-label="Short introduction">
    <span>About</span>
    <p>I’m Vivienne, a product analyst and strategist interested in how data, culture, and human behavior shape what people choose—and what they return to.</p>
    <a href="#about">More about me <ArrowDownRight size={15} /></a>
  </motion.section>
}

function Metric({ item }) {
  const type = item.type || 'scope'
  return <div className={`metric metric-${type}`}>
    <span>{metricLabels[type]}</span>
    <strong>{item.value}</strong>
    <small>{item.label}</small>
  </div>
}

function SelectedWork({ onOpen }) {
  const selected = selectedIds.map(id => projects.find(project => project.id === id)).filter(Boolean)
  const questions = {
    'tixr-pulse': 'Where should a ticketing platform expand next?',
    wetrip: 'Can a live product get group trips past the group chat?',
    'player-retention': 'Who returns after the first week?',
  }
  const disciplines = {
    'tixr-pulse': 'Product strategy',
    wetrip: 'Product laboratory',
    'player-retention': 'Product analytics',
  }
  const results = {
    'tixr-pulse': { type: 'model', text: 'Three priority markets surfaced through a four-stage venue scoring pipeline.' },
    wetrip: { type: 'observed', text: '345 visitors created 26 trips; 33% of accounts returned after seven or more days.' },
    'player-retention': { type: 'model', text: 'A random forest reached 0.640 held-out F1 across 40,000 players.' },
  }

  return (
    <section id="work" className="section-shell work-section">
      <div className="section-kicker work-kicker">
        <div><span>Selected work</span><small>Three questions worth opening</small></div>
      </div>
      <div className="selected-work selected-chapters">
        {selected.map((project, index) => (
          <motion.button {...reveal} type="button" className="project-chapter" key={project.id} onClick={() => onOpen(project)}>
            <div className="chapter-image">
              <img src={project.image} alt={`${project.title} project presentation`} />
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="chapter-copy">
              <small>{disciplines[project.id]} · {project.year}</small>
              <h3>{project.title}</h3>
              <p>{questions[project.id]}</p>
              <div className={`result-line result-${results[project.id].type}`}>
                <span>{metricLabels[results[project.id].type]}</span>
                <p>{results[project.id].text}</p>
              </div>
              <span className="open-case">Open case study <ArrowRight size={16} /></span>
            </div>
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
  const [filter, setFilter] = useState('All')
  const archive = useMemo(() => projects.filter(project => !selectedIds.includes(project.id)), [])
  const filtered = filter === 'All' ? archive : archive.filter(project => archiveGroups[filter]?.includes(project.id))
  const groupsFor = project => Object.entries(archiveGroups).filter(([, ids]) => ids.includes(project.id)).map(([group]) => group)
  return (
    <section className="archive-section section-shell">
      <div className="section-kicker archive-kicker"><div><span>More work</span><small>{archive.length} studies, products & prototypes</small></div></div>
      <div className="archive-filters" aria-label="Filter projects">
        {['All', ...Object.keys(archiveGroups)].map(group => <button className={filter === group ? 'active' : ''} key={group} onClick={() => setFilter(group)}>{group}</button>)}
      </div>
      <div className="archive-grid">
        {filtered.map(project => (
          <button type="button" className="archive-card" key={project.id} onClick={() => onOpen(project)}>
            <div className="archive-image"><img src={project.image} alt="" />{project.recognition && <span className="recognition">{project.recognition}</span>}</div>
            <div className="archive-card-head"><h3>{project.title}</h3><ArrowRight size={17} /></div>
            <p>{project.summary}</p>
            <div className="archive-tags">{groupsFor(project).map(group => <span key={group}>{group}</span>)}<time>{project.year}</time></div>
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
          {project.recognition && <div className="modal-recognition">{project.recognition}</div>}
          <h2>{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle}</p>
          <div className="modal-metrics">{project.impact.map(item => <Metric item={item} key={item.label} />)}</div>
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
  const [motionEnabled, setMotionEnabled] = useState(true)
  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', !motionEnabled)
    return () => document.documentElement.classList.remove('motion-off')
  }, [motionEnabled])
  return <MotionConfig reducedMotion={motionEnabled ? 'never' : 'always'}><Nav motionEnabled={motionEnabled} onToggleMotion={() => setMotionEnabled(value => !value)} /><main><Hero /><AboutIntro /><SelectedWork onOpen={setSelected} /><Practice /><Archive onOpen={setSelected} /><About /><Contact /></main><Footer /><AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence></MotionConfig>
}
