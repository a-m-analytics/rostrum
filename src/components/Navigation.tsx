import { useState } from 'react'
import { type Page } from '../App'

const links: { id: Page; label: string }[] = [
  { id: 'speech',    label: 'Speech' },
  { id: 'mod',       label: 'Mod Caucus' },
  { id: 'unmod',     label: 'Unmod Caucus' },
  { id: 'procedure', label: 'Procedure' },
]

const mono: React.CSSProperties = {
  fontFamily: 'Space Mono, monospace',
  fontSize: 11,
  letterSpacing: '0.16em',
  textTransform: 'uppercase' as const,
}

export default function Navigation({ current, onNavigate }: { current: Page; onNavigate: (p: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: '#F5F0E8' }}>

      {/* Announcement banner */}
      <div style={{ borderBottom: '0.5px solid #C8C0B0', padding: '8px 0', textAlign: 'center' }}>
        <button onClick={() => onNavigate('procedure')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          ...mono, fontSize: 10, color: '#4A4A4A',
        }}>
          · · New: Flashcard practice mode now available in Procedure Guide · ·
        </button>
      </div>

      {/* Main nav */}
      <div style={{ borderBottom: '0.5px solid #C8C0B0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 40px', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Geometric mark */}
            <div style={{ position: 'relative', width: 28, height: 22, flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 18, height: 8, border: '1px solid #0A0A0A', borderRadius: 4 }} />
              <div style={{ position: 'absolute', top: 4, left: 6, width: 3, height: 3, borderRadius: '50%', background: '#0A0A0A' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 4, width: 22, height: 8, border: '1px solid #0A0A0A', borderRadius: 4 }} />
              <div style={{ position: 'absolute', bottom: 2, left: 18, width: 3, height: 3, borderRadius: '50%', background: '#0A0A0A' }} />
            </div>
            <span style={{ ...mono, fontSize: 13, fontWeight: 700, color: '#0A0A0A' }}>Rostrum</span>
          </button>

          {/* Desktop links */}
          <nav style={{ display: 'flex', gap: 28 }} className="hidden md:flex">
            {links.map(link => (
              <button key={link.id} onClick={() => onNavigate(link.id)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                ...mono, fontSize: 10, fontWeight: 700,
                color: current === link.id ? '#0A0A0A' : '#7A7268',
                textDecoration: current === link.id ? 'underline' : 'none',
                textUnderlineOffset: 3,
                transition: 'color 0.14s',
              }}
                onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                onMouseLeave={e => (e.currentTarget.style.textDecoration = current === link.id ? 'underline' : 'none')}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Hamburger (mobile) */}
          <button className="md:hidden" onClick={() => setMenuOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ display: 'block', width: 20, height: 1, background: '#0A0A0A' }} />
            <span style={{ display: 'block', width: 20, height: 1, background: '#0A0A0A' }} />
            <span style={{ display: 'block', width: 20, height: 1, background: '#0A0A0A' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: '#F5F0E8', borderBottom: '0.5px solid #C8C0B0', padding: '16px 40px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {links.map(l => (
            <button key={l.id} onClick={() => { onNavigate(l.id); setMenuOpen(false) }} style={{
              background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
              ...mono, fontSize: 11, fontWeight: 700,
              color: current === l.id ? '#0A0A0A' : '#7A7268',
            }}>{l.label}</button>
          ))}
        </div>
      )}
    </header>
  )
}
