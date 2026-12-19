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
  return <motion.span className={`paint-mark paint-${tone} ${className}`} aria-hidden="true" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}><i /><b /></motion.span>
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
      <button className="motion-toggle" onClick={onToggleMotion} aria-pressed={motionEnabled} title="Toggle ambient animation and transitions">
        <span className="motion-indicator" aria-hidden="true" />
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
      <a className="scroll-cue" href="#about">About Vivienne <ArrowDownRight size={17} /></a>
    </section>
  )
}

function Metric({ item }) {
  const type = item.type || 'scope'
  return <div className={`metric metric-${type}`}>
    <span>{metricLabels[type]}</span>
    <strong>{item.value}</strong>
    <small>{item.label}</small>
  </div>
}

function SelectedWork({ onOpen, onReadFull }) {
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
          <motion.article {...reveal} className="project-chapter" key={project.id}>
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
              <div className="chapter-actions">
                {project.caseStudy === 'full' && <button className="primary-case" onClick={() => onReadFull(project)}>Read full case study <ArrowRight size={16} /></button>}
                <button className="open-case" onClick={() => onOpen(project)}>{project.caseStudy === 'full' ? 'Quick view' : 'Open project'} <ArrowRight size={16} /></button>
              </div>
            </div>
          </motion.article>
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

function ProjectModal({ project, onClose, onReadFull }) {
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
          {project.caseStudy === 'full' && <button className="modal-full-link" onClick={() => { onClose(); onReadFull(project) }}>Read full scrolling case study <ArrowRight size={15} /></button>}
          {project.links.length > 0 && <div className="modal-links">{project.links.map(link => <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.label}<ExternalLink size={15} /></a>)}</div>}
        </div>
      </motion.aside>
    </motion.div>
  )
}

function FullCaseStudy({ project, onClose }) {
  useEffect(() => {
    const listener = event => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', listener)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', listener) }
  }, [onClose])

  const funnel = [
    ['345', 'Unique visitors'],
    ['15', 'Accounts created'],
    ['9', 'Generated itinerary'],
    ['6', 'Reached final plan'],
  ]

  return <motion.div className="full-case" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <header className="full-case-nav">
      <button onClick={onClose}>← Back to portfolio</button>
      <span>WeTrip · Full case study</span>
      <button onClick={onClose} aria-label="Close full case study"><X size={19} /></button>
    </header>
    <div className="full-case-body">
      <section className="full-case-hero section-shell">
        <div>
          <p className="section-label">Product laboratory · 2026</p>
          <h1>Get the trip out of the <em>group chat.</em></h1>
          <p>{project.summary}</p>
          <div className="modal-tech">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
        </div>
        <img src={project.image} alt="WeTrip final presentation cover" />
      </section>
      <section className="case-outcomes section-shell">
        <div><span>Post-launch evidence</span><p>Descriptive measurements from the initial public release—not a causal uplift claim.</p></div>
        {project.impact.map(item => <Metric item={item} key={item.label} />)}
      </section>
      <section className="case-narrative section-shell">
        <aside aria-label="Case study sections"><span>01 Question</span><span>02 Evidence</span><span>03 Decision</span><span>04 Outcome</span></aside>
        <div className="case-story">
          <article><p className="section-label">01 · Question</p><h2>Can group interest become a plan everyone agrees to?</h2><p>{project.problem}</p></article>
          <article><p className="section-label">02 · Evidence</p><h2>Research, build, then measure the live funnel.</h2><p>{project.methodology}</p><div className="launch-funnel">{funnel.map(([value, label], index) => <div style={{ '--funnel-width': `${100 - index * 16}%` }} key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></article>
          <article><p className="section-label">03 · Decision</p><h2>Prioritize a shorter path to first value.</h2><ul>{project.findings.slice(1).map(finding => <li key={finding}>{finding}</li>)}</ul></article>
          <article><p className="section-label">04 · Outcome and limits</p><h2>Real usage, carefully described.</h2><p>The launch reached 345 unique visitors, 26 created trips, and six final plans. A third of created accounts returned after seven or more days. These are observed launch outcomes; they do not establish that any single feature caused the behavior.</p></article>
        </div>
      </section>
      <section className="full-case-next"><div className="section-shell"><p className="section-label">Next step</p><h2>Improve mobile onboarding, shorten time to itinerary, and measure the next cohort.</h2><button onClick={onClose}>Explore the rest of the work <ArrowRight size={17} /></button></div></section>
    </div>
  </motion.div>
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
  const [fullProject, setFullProject] = useState(null)
  const [motionEnabled, setMotionEnabled] = useState(true)
  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', !motionEnabled)
    document.documentElement.classList.toggle('motion-on', motionEnabled)
    return () => { document.documentElement.classList.remove('motion-off'); document.documentElement.classList.remove('motion-on') }
  }, [motionEnabled])
  useEffect(() => {
    if (!motionEnabled) return undefined
    const animations = []
    const animateAll = (selector, keyframes, options) => {
      document.querySelectorAll(selector).forEach(element => animations.push(element.animate(keyframes, options)))
    }
    animateAll('.hero-stroke, .practice-paint, .portrait-wrap .paint-mark', [
      { transform: 'rotate(-1deg) translate3d(-8px, 0, 0)' },
      { transform: 'rotate(.7deg) translate3d(12px, -5px, 0)' },
    ], { duration: 4200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
    animateAll('.chapter-image img', [
      { transform: 'scale(1)' },
      { transform: 'scale(1.04)' },
    ], { duration: 6500, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
    animateAll('.scroll-cue svg', [
      { transform: 'translateY(0)' },
      { transform: 'translateY(7px)' },
      { transform: 'translateY(0)' },
    ], { duration: 1500, iterations: Infinity, easing: 'ease-in-out' })
    animateAll('.status-dot', [
      { boxShadow: '0 0 0 4px rgba(104,123,87,.14)' },
      { boxShadow: '0 0 0 10px rgba(104,123,87,.03)' },
    ], { duration: 1800, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
    return () => animations.forEach(animation => animation.cancel())
  }, [motionEnabled])
  return <MotionConfig reducedMotion={motionEnabled ? 'never' : 'always'}><Nav motionEnabled={motionEnabled} onToggleMotion={() => setMotionEnabled(value => !value)} /><main><Hero /><About /><SelectedWork onOpen={setSelected} onReadFull={setFullProject} /><Practice /><Archive onOpen={setSelected} /><Contact /></main><Footer /><AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} onReadFull={setFullProject} />}{fullProject && <FullCaseStudy project={fullProject} onClose={() => setFullProject(null)} />}</AnimatePresence></MotionConfig>
}
