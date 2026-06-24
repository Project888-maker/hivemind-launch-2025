'use client'
import { useState, useEffect } from 'react'
import { Menu, X, Brain } from 'lucide-react'
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-violet-500/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center"><Brain className="w-6 h-6 text-white" /></div>
          <span className="font-black text-xl text-white tracking-tight">Hivemind</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Agents', 'How It Works', 'Features', 'FAQ'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-zinc-400 hover:text-white text-sm font-medium transition-colors">{link}</a>
          ))}
        </div>
        <button onClick={() => document.dispatchEvent(new CustomEvent('openPricing'))} className="hidden md:block bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:from-violet-500 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:-translate-y-0.5">Request Pricing</button>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden bg-[#0a0a0a]/98 border-t border-violet-500/10 px-6 py-4 space-y-4">
          {['Agents', 'How It Works', 'Features', 'FAQ'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="block text-zinc-400 hover:text-white py-2 text-sm" onClick={() => setOpen(false)}>{link}</a>
          ))}
          <button onClick={() => { setOpen(false); document.dispatchEvent(new CustomEvent('openPricing')) }} className="w-full bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold py-3 rounded-xl text-sm">Request Pricing</button>
        </div>
      )}
    </nav>
  )
}