import { motion } from 'framer-motion'

const Pill = ({ children }) => (
  <span style={{
    padding: '6px 10px',
    background: '#eef2ff',
    borderRadius: 999,
    fontSize: 12,
    marginRight: 8,
    marginBottom: 8
  }}>
    {children}
  </span>
)

export default function App() {
  const projects = [
    {
      title: 'Event.IO',
      description: 'Event handler web app built with Vue, PHP, SQL using Agile methodology.',
      skills: ['Vue','PHP','SQL','HTML','CSS','JavaScript','Agile']
    },
    {
      title: 'Distributed Sort & Aggregation System',
      description: 'Optimized distributed pipeline with Docker, K3s and Linux.',
      skills: ['Docker','K3s','Linux','System Optimization']
    },
    {
      title: 'AutoTasker (Capstone)',
      description: 'Full-stack task automation for restaurant ops (React, Node.js, MariaDB).',
      skills: ['React','Node.js','MariaDB','Docker Compose','phpMyAdmin']
    }
  ]

  return (
    <div style={{fontFamily:'ui-sans-serif, system-ui', padding: 24, maxWidth: 1100, margin: '0 auto'}}>
      <header style={{textAlign:'center', marginBottom: 32}}>
        <motion.h1 initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.5}} style={{fontSize: 40, fontWeight: 800}}>
          Kim-Phung Bui
        </motion.h1>
        <p style={{color:'#475569'}}>Computer Science Student • Developer • Fort Smith, AR</p>
        <div style={{marginTop: 12}}>
          <a href="mailto:pbui00@uafs.edu" style={{padding:'10px 14px', border:'1px solid #e5e7eb', borderRadius:10, textDecoration:'none'}}>
            Contact
          </a>
        </div>
      </header>

      <section style={{marginBottom: 28}}>
        <h2 style={{fontSize: 22, fontWeight: 700}}>About</h2>
        <p style={{color:'#334155'}}>
          B.S. Computer Science (Minor: Mathematics) — University of Arkansas–Fort Smith (May 2025, GPA 3.80).
          Skilled in Java, Python, C#, COBOL; passionate about full-stack development, containers, and UX.
        </p>
      </section>

      <section style={{marginBottom: 28}}>
        <h2 style={{fontSize: 22, fontWeight: 700}}>Projects</h2>
        <div style={{display:'grid', gap:16, gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))'}}>
          {projects.map((p, i) => (
            <div key={i} style={{padding:16, border:'1px solid #e5e7eb', borderRadius:16}}>
              <h3 style={{fontSize:18, fontWeight:700}}>{p.title}</h3>
              <p style={{color:'#475569', margin:'6px 0 8px'}}>{p.description}</p>
              <div style={{display:'flex', flexWrap:'wrap'}}>
                {p.skills.map((s, j) => <Pill key={j}>{s}</Pill>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{fontSize: 22, fontWeight: 700}}>Experience</h2>
        <ul style={{color:'#334155'}}>
          <li><strong>IT Tech Support</strong> — Eric Teoh Network Service Company: Windows troubleshooting, updates/backups, AV monitoring.</li>
          <li><strong>Photographer</strong> — Vietnam Arkansas: Composition, lighting, editing.</li>
          <li><strong>Manicurist</strong> — Pro Nails: Client service, safety and quality.</li>
        </ul>
      </section>
    </div>
  )
}
