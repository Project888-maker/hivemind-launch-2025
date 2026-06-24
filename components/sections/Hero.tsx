'use client'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(124,58,237,0.25),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(59,130,246,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1s'}} />
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4" />
          Powered by Multi-Agent AI Debate Engine
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none mb-8">
          <span className="text-white">The Future of</span><br />
          <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">AI Decisions</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">Deploy a council of specialised AI agents that debate every angle of your most critical business decisions — and deliver consensus recommendations you can trust.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button onClick={() => document.dispatchEvent(new CustomEvent('openPricing'))} className="group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-500 hover:from-violet-500 hover:to-blue-400 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-2xl shadow-violet-500/30 hover:-translate-y-1 text-base">
            Request Pricing <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-2 border border-white/10 hover:border-violet-500/40 text-zinc-300 hover:text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-base">
            <Zap className="w-5 h-5 text-violet-400" /> Watch Demo
          </button>
        </div>
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[['6','AI Agents'],['99.9%','Uptime'],['10x','Faster Decisions']].map(([num,label]) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black text-white mb-1">{num}</div>
              <div className="text-xs text-zinc-500 font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-violet-500/50 to-transparent" />
        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-bounce" />
      </div>
    </section>
  )
}