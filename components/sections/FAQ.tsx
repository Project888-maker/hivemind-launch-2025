'use client'
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
const faqs = [
  { q:'How is Hivemind different from a single AI assistant?', a:'Unlike a single AI model that produces one perspective, Hivemind deploys six specialised agents that actively debate and challenge each other. This adversarial process surfaces blind spots, stress-tests assumptions, and produces far more robust recommendations than any single model can achieve.' },
  { q:'What types of decisions is Hivemind best suited for?', a:'Hivemind excels at complex, high-stakes decisions: M&A strategy, market entry, product roadmap prioritisation, risk assessment, organisational restructuring, and regulatory compliance. Any decision where multiple perspectives matter.' },
  { q:'How long does the debate process take?', a:'Most decisions are fully analysed within 5-15 minutes. Complex multi-scenario analyses may take up to 30 minutes. You receive a live stream of the debate as it unfolds, so you can follow the reasoning in real time.' },
  { q:'Is my data secure and confidential?', a:'Absolutely. We are SOC 2 Type II certified with end-to-end encryption. Your decision data is never used to train our models, never shared with third parties, and can be deleted on request.' },
  { q:'Do you offer custom agent configurations?', a:"Yes. Enterprise plans allow you to customise agent personas, add domain-specific knowledge bases, and configure the consensus weighting to match your organisation's decision-making framework." }
]
export default function FAQ() {
  const [open, setOpen] = useState<number|null>(null)
  return (
    <section id="faq" className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">Questions?</h2>
          <p className="text-zinc-400 text-lg">Everything you need to know about Hivemind.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open===i ? 'bg-[#141414] border-violet-500/30' : 'bg-[#111] border-white/[0.06]'}`}>
              <button onClick={() => setOpen(open===i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                <span className="font-semibold text-white pr-4 text-sm md:text-base">{faq.q}</span>
                <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${open===i ? 'bg-violet-500/20' : 'bg-white/5'}`}>
                  {open===i ? <Minus className="w-3.5 h-3.5 text-violet-400" /> : <Plus className="w-3.5 h-3.5 text-zinc-400" />}
                </div>
              </button>
              {open===i && <div className="px-6 pb-6 text-zinc-400 text-sm leading-relaxed border-t border-white/5 pt-4">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}