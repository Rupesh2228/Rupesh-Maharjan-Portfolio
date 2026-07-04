import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiDownload, FiExternalLink, FiMenu, FiX,
} from 'react-icons/fi'
import { VscCircleFilled } from 'react-icons/vsc'

/* ---------- shared bits ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function CommentLabel({ tag, children }) {
  return (
    <p className="font-mono text-sm text-accent2 mb-3">
      <span className="text-text2">// </span>
      {tag} <span className="text-text2">— {children}</span>
    </p>
  )
}

function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`px-6 md:px-10 py-24 max-w-6xl mx-auto ${className}`}>
      {children}
    </section>
  )
}

function WindowChrome({ filename, children }) {
  return (
    <div className="rounded-xl border border-border bg-bg2 shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0b1220] border-b border-border">
        <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        <span className="ml-4 font-mono text-xs text-text2">{filename}</span>
      </div>
      <div className="p-6 md:p-8">{children}</div>
    </div>
  )
}

/* ---------- nav ---------- */

const navItems = ['about', 'skills', 'services', 'projects', 'experience', 'contact']

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-bg/80 border-b border-border">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a href="#top" className="font-display font-bold text-lg text-text">
          rupesh<span className="text-accent">.</span>dev
        </a>
        <ul className="hidden md:flex items-center gap-7 font-mono text-sm">
          {navItems.map((item) => (
            <li key={item}>
              <a href={`#${item}`} className="text-text2 hover:text-accent2 transition-colors">
                ~/{item}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-block border border-accent text-accent px-4 py-2 rounded-md text-sm font-mono hover:bg-accent hover:text-bg transition-colors"
        >
          hire_me()
        </a>
        <button className="md:hidden text-text2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>
      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-4 font-mono text-sm">
          {navItems.map((item) => (
            <li key={item}>
              <a href={`#${item}`} onClick={() => setOpen(false)} className="block py-2 text-text2 hover:text-accent2">
                ~/{item}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

/* ---------- hero ---------- */

const roles = ['MERN Stack Developer', 'React & Node.js Engineer', 'REST API Builder']

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = roles[roleIndex]
    const speed = deleting ? 40 : 80
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(full.slice(0, text.length + 1))
        if (text.length + 1 === full.length) setTimeout(() => setDeleting(true), 1200)
      } else {
        setText(full.slice(0, text.length - 1))
        if (text.length === 0) {
          setDeleting(false)
          setRoleIndex((roleIndex + 1) % roles.length)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex])

  return (
    <Section id="top" className="pt-40 pb-16 grid md:grid-cols-2 gap-12 items-center">
      <motion.div initial="hidden" animate="show" variants={fadeUp}>
        <p className="font-mono text-accent2 mb-4">👋 hello, world.</p>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-4">
          I'm Rupesh Maharjan
        </h1>
        <div className="font-mono text-lg md:text-xl text-accent mb-6 h-8">
          {text}
          <span className="blink-cursor">|</span>
        </div>
        <p className="text-text2 leading-relaxed mb-8 max-w-md">
          I build modern, responsive, and secure full-stack web applications
          using MongoDB, Express.js, React, and Node.js.
        </p>
        <div className="flex flex-wrap gap-4 mb-8">
          <a href="/Rupesh_Maharjan_CV.pdf" className="flex items-center gap-2 bg-accent text-bg font-semibold px-5 py-3 rounded-md hover:bg-blue-400 transition-colors">
            <FiDownload /> Download CV
          </a>
          <a href="#projects" className="border border-border px-5 py-3 rounded-md hover:border-accent2 hover:text-accent2 transition-colors">
            View Projects
          </a>
          <a href="#contact" className="border border-border px-5 py-3 rounded-md hover:border-accent2 hover:text-accent2 transition-colors">
            Contact Me
          </a>
        </div>
        <div className="flex gap-5 text-text2">
          <a href="https://github.com/" aria-label="GitHub" className="hover:text-accent2 transition-colors"><FiGithub size={20} /></a>
          <a href="https://linkedin.com/" aria-label="LinkedIn" className="hover:text-accent2 transition-colors"><FiLinkedin size={20} /></a>
          <a href="mailto:rupesh@example.com" aria-label="Email" className="hover:text-accent2 transition-colors"><FiMail size={20} /></a>
        </div>
      </motion.div>

      <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.2 }}>
        <WindowChrome filename="hero.jsx">
          <pre className="font-mono text-sm leading-relaxed overflow-x-auto">
            <code>
              <span className="text-accent">const</span> <span className="text-accent2">developer</span> = {'{'}
              {'\n'}  name: <span className="text-yellow-300">'Rupesh Maharjan'</span>,
              {'\n'}  role: <span className="text-yellow-300">'MERN Stack Developer'</span>,
              {'\n'}  location: <span className="text-yellow-300">'Nepal'</span>,
              {'\n'}  stack: [<span className="text-yellow-300">'MongoDB'</span>, <span className="text-yellow-300">'Express'</span>, <span className="text-yellow-300">'React'</span>, <span className="text-yellow-300">'Node'</span>],
              {'\n'}  availableForFreelance: <span className="text-accent">true</span>,
              {'\n'}{'}'};
            </code>
          </pre>
        </WindowChrome>
      </motion.div>
    </Section>
  )
}

/* ---------- about ---------- */

const aboutFacts = [
  ['Name', 'Rupesh Maharjan'],
  ['Location', 'Nepal'],
  ['Role', 'MERN Stack Developer'],
  ['Availability', 'Open for Freelance'],
  ['Email', 'rupesh@example.com'],
  ['Phone', '+977-00-000-0000'],
]

function About() {
  return (
    <Section id="about">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <CommentLabel tag="01">about me</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-6">Who I am</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <p className="text-text2 leading-relaxed">
            I am a passionate MERN Stack Developer from Nepal. I enjoy building
            modern web applications that solve real-world problems. I love
            learning new technologies and continuously improving my
            development skills — from secure authentication systems to
            responsive, production-ready interfaces.
          </p>
          <dl className="grid grid-cols-2 gap-4 font-mono text-sm">
            {aboutFacts.map(([k, v]) => (
              <div key={k} className="border border-border rounded-lg p-3 bg-bg2">
                <dt className="text-text2">{k}</dt>
                <dd className="text-text mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- skills ---------- */

const skillGroups = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'React', 'React Router'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST API', 'JWT Authentication', 'Bcrypt', 'Multer'] },
  { title: 'Database', items: ['MongoDB', 'Mongoose'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'] },
  { title: 'Deployment', items: ['Netlify', 'Vercel', 'Render'] },
  { title: 'Currently Learning', items: ['Next.js', 'TypeScript', 'Docker'] },
]

function Skills() {
  return (
    <Section id="skills" className="bg-bg2/40 rounded-3xl">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <CommentLabel tag="02">skills.list()</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-10">What I work with</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div key={group.title} className="border border-border rounded-xl p-5 bg-bg">
              <h3 className="font-mono text-accent2 text-sm mb-3">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="text-xs font-mono px-2.5 py-1 rounded-full border border-border text-text2">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- services ---------- */

const services = [
  ['Website Development', 'Responsive websites built with React and modern tooling.'],
  ['Backend API Development', 'REST APIs designed with Express and Node.js.'],
  ['Authentication', 'JWT login, Google login, and forgot-password flows.'],
  ['Database Design', 'MongoDB schema and database architecture.'],
  ['Admin Dashboard', 'Modern, data-driven admin panels.'],
  ['Responsive Design', 'Interfaces tuned for desktop, tablet, and mobile.'],
]

function Services() {
  return (
    <Section id="services">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <CommentLabel tag="03">services.offer()</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-10">What I can build for you</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(([title, desc]) => (
            <div key={title} className="rounded-xl p-6 bg-card/40 border border-border hover:border-accent transition-colors hover:-translate-y-1 duration-300">
              <p className="text-accent2 font-mono text-sm mb-2">✔</p>
              <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
              <p className="text-text2 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- projects ---------- */

const projects = [
  {
    title: 'Hotel Management System',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS', 'JWT'],
    features: ['User Authentication', 'Room Booking', 'Food Ordering', 'Travel Booking', 'Admin Dashboard', 'Payment Integration'],
  },
  {
    title: 'Authentication System',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    features: ['Register', 'Login', 'JWT', 'Forgot Password', 'Reset Password', 'Google Login'],
  },
  {
    title: 'Notes App',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    features: ['CRUD', 'Search', 'Filter', 'Authentication'],
  },
  {
    title: 'Portfolio Website',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    features: ['Section-based layout', 'Scroll animations', 'Fully responsive'],
  },
]

function ProjectCard({ project }) {
  return (
    <div className="rounded-xl border border-border bg-bg2 overflow-hidden group">
      <div className="h-40 bg-gradient-to-br from-accent/20 to-accent2/10 flex items-center justify-center font-mono text-text2 text-sm">
        project screenshot
      </div>
      <div className="p-6">
        <h3 className="font-display font-semibold text-xl mb-3">{project.title}</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-card text-text2">{t}</span>
          ))}
        </div>
        <ul className="text-text2 text-sm space-y-1 mb-5">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <VscCircleFilled className="text-accent2 mt-1.5 flex-shrink-0" size={6} />
              {f}
            </li>
          ))}
        </ul>
        <div className="flex gap-4 font-mono text-sm">
          <a href="#" className="flex items-center gap-1 text-text2 hover:text-accent2 transition-colors">
            <FiGithub /> Code
          </a>
          <a href="#" className="flex items-center gap-1 text-text2 hover:text-accent transition-colors">
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <Section id="projects">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={fadeUp}>
        <CommentLabel tag="04">projects.featured</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-10">Featured Projects</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- experience / education / certifications ---------- */

function Experience() {
  return (
    <Section id="experience" className="grid md:grid-cols-2 gap-10">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <CommentLabel tag="05">experience</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-6">Experience</h2>
        <div className="border-l-2 border-accent pl-5">
          <h3 className="font-display font-semibold text-lg">MERN Stack Developer</h3>
          <p className="font-mono text-xs text-text2 mb-2">Personal &amp; Freelance Projects</p>
          <p className="text-text2 leading-relaxed">
            Built full-stack applications using React, Express, MongoDB, and
            Node.js — focused on secure authentication, responsive UI, REST
            APIs, and database design.
          </p>
        </div>
      </motion.div>

      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <CommentLabel tag="06">education</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-6">Education</h2>
        <div className="border-l-2 border-accent2 pl-5 mb-8">
          <h3 className="font-display font-semibold text-lg">Bachelor's Degree</h3>
          <p className="text-text2">Computer Science</p>
        </div>
        <CommentLabel tag="07">certifications</CommentLabel>
        <div className="flex flex-wrap gap-2">
          {['JavaScript', 'React', 'Node', 'MongoDB', 'FreeCodeCamp', 'Coursera', 'Udemy'].map((c) => (
            <span key={c} className="text-xs font-mono px-2.5 py-1 rounded-full border border-border text-text2">{c}</span>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- github stats + testimonials ---------- */

function GithubStats() {
  const stats = [['Repositories', '20+'], ['Contributions', '500+'], ['Languages Used', '6']]
  return (
    <Section id="github-stats" className="bg-bg2/40 rounded-3xl">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <CommentLabel tag="08">github --stats</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-10">GitHub Activity</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-bg p-6 text-center">
              <p className="font-display font-extrabold text-3xl text-accent mb-1">{value}</p>
              <p className="font-mono text-sm text-text2">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}

function Testimonials() {
  return (
    <Section id="testimonials">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <CommentLabel tag="09">testimonials</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-8">What clients say</h2>
        <div className="rounded-xl border border-border bg-bg2 p-8 max-w-2xl">
          <p className="text-accent2 mb-3">⭐⭐⭐⭐⭐</p>
          <p className="text-text2 italic mb-4">
            Excellent developer. Delivered on time and communicated clearly
            throughout the project.
          </p>
          <p className="font-mono text-sm text-text">— Future client review will appear here</p>
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- contact ---------- */

function Contact() {
  return (
    <Section id="contact">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <CommentLabel tag="10">contact.send()</CommentLabel>
        <h2 className="font-display font-bold text-3xl mb-10">Let's build something together</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <a href="mailto:rupesh@example.com" className="flex items-center gap-3 text-text2 hover:text-accent2 transition-colors">
              <FiMail /> rupesh@example.com
            </a>
            <a href="tel:+9770000000" className="flex items-center gap-3 text-text2 hover:text-accent2 transition-colors">
              <FiPhone /> +977-00-000-0000
            </a>
            <p className="flex items-center gap-3 text-text2">
              <FiMapPin /> Nepal
            </p>
            <div className="flex gap-5 pt-4">
              <a href="https://github.com/" aria-label="GitHub" className="hover:text-accent2 transition-colors"><FiGithub size={20} /></a>
              <a href="https://linkedin.com/" aria-label="LinkedIn" className="hover:text-accent2 transition-colors"><FiLinkedin size={20} /></a>
            </div>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your name" className="w-full bg-bg2 border border-border rounded-md px-4 py-3 text-sm focus:border-accent outline-none" />
            <input type="email" placeholder="Your email" className="w-full bg-bg2 border border-border rounded-md px-4 py-3 text-sm focus:border-accent outline-none" />
            <textarea placeholder="Your message" rows={4} className="w-full bg-bg2 border border-border rounded-md px-4 py-3 text-sm focus:border-accent outline-none" />
            <button type="submit" className="bg-accent text-bg font-semibold px-6 py-3 rounded-md hover:bg-blue-400 transition-colors">
              Send message
            </button>
          </form>
        </div>
      </motion.div>
    </Section>
  )
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display font-bold">
          rupesh<span className="text-accent">.</span>dev
        </p>
        <ul className="flex gap-6 font-mono text-sm text-text2">
          {navItems.map((item) => (
            <li key={item}><a href={`#${item}`} className="hover:text-accent2">{item}</a></li>
          ))}
        </ul>
        <p className="text-text2 text-xs font-mono">© {new Date().getFullYear()} Rupesh Maharjan</p>
      </div>
    </footer>
  )
}

/* ---------- app ---------- */

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <GithubStats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
