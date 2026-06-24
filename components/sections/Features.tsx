import { GitBranch, BarChart3, Shield, Users, FileSearch, Lock } from 'lucide-react'
const features = [
  { icon:GitBranch, title:'Multi-Agent Debate', desc:'Six specialised AI agents simultaneously analyse every decision from distinct, complementary perspectives.', color:'text-violet-400', bg:'bg-violet-500/10 border-violet-500/20' },
  { icon:BarChart3, title:'Real-Time Analysis', desc:'Live processing of your decision context with streaming updates as agents develop and refine their positions.', color:'text-blue-400', bg:'bg-blue-500/10 border-blue-500/20' },
  { icon:Shield, title:'Bias Detection', desc:'Advanced algorithms identify and flag cognitive biases, groupthink, and logical fallacies in the debate.', color:'text-emerald-400', bg:'bg-emerald-500/10 border-emerald-500/20' },
  { icon:Users, title:'Consensus Engine', desc:'Proprietary synthesis algorithm weighs all perspectives and produces confidence-scored recommendations.', color:'text-amber-400', bg:'bg-amber-500/10 border-amber-500/20' },
  { icon:FileSearch, title:'Audit Trail', desc:'Complete record of every argument, counter-argument, and reasoning chain for full decision transparency.', color:'text-pink-400', bg:'bg-pink-500/10 border-pink-500/20' },
  { icon:Lock, title:'Enterprise Security', desc:'SOC 2 Type II certified. End-to-end encryption. Your decision data never trains our models.', color:'text-cyan-400', bg:'bg-cyan-500/10 border-cyan-500/20' }
]
export default function Features() {
  return (
    <section id="features" className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5 text-xs text-violet-400 font-medium mb-6">Platform Capabilities</div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">Built for Enterprise</h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">Every feature engineered for organisations where decisions carry real consequences.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="group bg-[#111] hover:bg-[#141414] border border-white/[0.06] hover:border-violet-500/20 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1">
              <div className={`w-12 h-12 rounded-xl ${feature.bg} border flex items-center justify-center mb-5`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}