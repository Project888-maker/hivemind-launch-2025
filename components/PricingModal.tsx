'use client'
import { useState, useEffect } from 'react'
import { X, Send, DollarSign } from 'lucide-react'
export default function PricingModal() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ company: '', email: '', useCase: '', message: '' })
  useEffect(() => {
    const handler = () => setOpen(true)
    document.addEventListener('openPricing', handler)
    return () => document.removeEventListener('openPricing', handler)
  }, [])
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => { setOpen(false); setSubmitted(false); setForm({ company: '', email: '', useCase: '', message: '' }) }, 2500)
  }
  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed bottom-8 right-8 z-40 bg-gradient-to-r from-violet-600 to-blue-500 text-white font-bold px-6 py-4 rounded-2xl shadow-2xl shadow-violet-500/40 hover:from-violet-500 hover:to-blue-400 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 text-sm">
        <DollarSign className="w-4 h-4" /> Request Pricing
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-lg bg-[#111] border border-violet-500/30 rounded-3xl p-8 shadow-2xl shadow-violet-500/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/5 to-blue-500/5" />
            <div className="relative">
              <button onClick={() => setOpen(false)} className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center"><X className="w-4 h-4 text-zinc-400" /></button>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center mx-auto mb-4"><Send className="w-8 h-8 text-white" /></div>
                  <h3 className="text-2xl font-black text-white mb-2">Request Sent!</h3>
                  <p className="text-zinc-400">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="text-2xl font-black text-white mb-2">Request Pricing</h3>
                    <p className="text-zinc-400 text-sm">Tell us about your use case and we'll prepare a custom proposal.</p>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-zinc-400 font-medium mb-1.5 block">Company Name</label>
                        <input type="text" required placeholder="Acme Corp" value={form.company} onChange={e => setForm({...form, company: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 transition-colors" />
                      </div>
                      <div>
                        <label className="text-xs text-zinc-400 font-medium mb-1.5 block">Work Email</label>
                        <input type="email" required placeholder="you@company.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 font-medium mb-1.5 block">Use Case</label>
                      <select required value={form.useCase} onChange={e => setForm({...form, useCase: e.target.value})} className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-violet-500/50">
                        <option value="">Select your use case</option>
                        <option value="strategic">Strategic Planning</option>
                        <option value="risk">Risk Analysis</option>
                        <option value="product">Product Decisions</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 font-medium mb-1.5 block">Message</label>
                      <textarea placeholder="Tell us about your decision-making challenges..." rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 resize-none" />
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-violet-600 to-blue-500 hover:from-violet-500 hover:to-blue-400 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-violet-500/25 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" /> Send Request
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}