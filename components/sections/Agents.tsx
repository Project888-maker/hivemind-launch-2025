'use client'
import { useState } from 'react'
const agents = [
  { id:1, name:'The Strategist', role:'Long-term Vision & Planning', description:'Analyses macro trends and long-term implications, ensuring decisions align with strategic objectives.', tags:['Strategic Planning','Trend Analysis','Vision'], color:'from-violet-600 to-purple-600', img:'https://picsum.photos/seed/strategist99/400/500' },
  { id:2, name:"The Devil's Advocate", role:'Risk & Challenge Identification', description:'Systematically challenges every assumption and surfaces hidden risks before they become problems.', tags:['Risk Detection','Critical Analysis','Stress Testing'], color:'from-red-600 to-rose-600', img:'https://picsum.photos/seed/advocate99/400/500' },
  { id:3, name:'The Analyst', role:'Data & Quantitative Reasoning', description:'Processes vast datasets to extract actionable insights and quantify decision outcomes.', tags:['Data Analysis','Forecasting','Metrics'], color:'from-blue-600 to-cyan-600', img:'https://picsum.photos/seed/analyst99/400/500' },
  { id:4, name:'The Ethicist', role:'Values & Compliance Guardian', description:'Ensures decisions align with ethical standards, regulatory requirements, and stakeholder values.', tags:['Ethics Review','Compliance','Stakeholder Impact'], color:'from-emerald-600 to-teal-600', img:'https://picsum.photos/seed/ethicist99/400/500' },
  { id:5, name:'The Innovator', role:'Creative Solutions & Disruption', description:'Generates unconventional approaches and identifies breakthrough opportunities others miss.', tags:['Innovation','Creative Thinking','Opportunities'], color:'from-amber-600 to-orange-600', img:'https://picsum.photos/seed/innovator99/400/500' },
  { id:6, name:'The Moderator', role:'Consensus & Synthesis Engine', description:'Synthesises all agent perspectives into clear, actionable recommendations with full audit trails.', tags:['Consensus Building','Synthesis','Reporting'], color:'from-pink-600 to-fuchsia-600', img:'https://picsum.photos/seed/moderator99/400/500' }
]
export default function Agents() {
  const [hovered, setHovered] = useState<number|null>(null)
  return (
    <section id="agents" className="py-32 px-6 bg-[#0a0a0a] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(124,58,237,0.06),transparent)]" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5 text-xs text-violet-400 font-medium mb-6">Your AI Council</div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">Meet Your AI Council</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Six specialised agents, each with a distinct perspective, working in concert to challenge, analyse, and refine every decision.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <div key={agent.id} onMouseEnter={() => setHovered(agent.id)} onMouseLeave={() => setHovered(null)}
              className={`group relative bg-[#111] border rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer ${
                hovered === agent.id ? 'border-violet-500/50 shadow-2xl shadow-violet-500/20 -translate-y-2' : 'border-white/[0.06] hover:border-violet-500/30'
              }`}>
              <div className="relative w-full h-64 overflow-hidden">
                <img src={agent.img} alt={agent.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/20 to-transparent" />
                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full bg-gradient-to-r ${agent.color} shadow-lg`} />
              </div>
              <div className="p-6">
                <span className={`text-xs font-semibold bg-gradient-to-r ${agent.color} bg-clip-text text-transparent uppercase tracking-wider`}>{agent.role}</span>
                <h3 className="text-xl font-black text-white mt-1 mb-3">{agent.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{agent.description}</p>
                <div className="flex flex-wrap gap-2">
                  {agent.tags.map(tag => (<span key={tag} className="text-xs bg-white/5 border border-white/10 text-zinc-300 px-3 py-1 rounded-full">{tag}</span>))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}