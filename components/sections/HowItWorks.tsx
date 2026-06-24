import { FileText, MessageSquare, CheckCircle } from 'lucide-react'
const steps = [
  { number:'01', icon:FileText, title:'Submit Your Decision', description:'Describe the decision you need to make — strategic, operational, or financial. Provide context, constraints, and objectives.' },
  { number:'02', icon:MessageSquare, title:'Agents Debate All Angles', description:'Your six AI agents simultaneously analyse the problem from their unique perspectives, challenging each other and refining arguments in real time.' },
  { number:'03', icon:CheckCircle, title:'Receive Consensus Recommendation', description:'The Moderator synthesises all perspectives into a clear recommendation with confidence scores, risk flags, and a full audit trail.' }
]
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-xs text-blue-400 font-medium mb-6">Simple Process</div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">How It Works</h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">From question to consensus in minutes, not weeks.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="bg-[#111] border border-white/[0.06] hover:border-violet-500/30 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl font-black text-violet-500/20 leading-none">{step.number}</div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <step.icon className="w-6 h-6 text-violet-400" />
                </div>
              </div>
              <h3 className="text-xl font-black text-white mb-3">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}