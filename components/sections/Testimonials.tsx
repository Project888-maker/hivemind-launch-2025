const testimonials = [
  { quote:'Hivemind surfaced a regulatory risk our entire leadership team had missed. It paid for itself in the first week.', name:'Sarah Chen', title:'Chief Strategy Officer', company:'Meridian Capital', avatar:'SC' },
  { quote:"The Devil's Advocate agent alone is worth the investment. It challenges assumptions in ways no human consultant would dare.", name:'James Okafor', title:'VP Product', company:'Nexus Technologies', avatar:'JO' },
  { quote:"We've reduced our strategic planning cycles from 3 months to 3 weeks. The consensus reports are boardroom-ready.", name:'Elena Vasquez', title:'CEO', company:'Apex Ventures', avatar:'EV' }
]
export default function Testimonials() {
  return (
    <section className="py-32 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">Trusted by Leaders</h2>
          <p className="text-zinc-400 text-lg">Enterprises using Hivemind to make better decisions, faster.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#111] border border-white/[0.06] hover:border-violet-500/20 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <div className="flex mb-4">{[...Array(5)].map((_,s) => (<svg key={s} className="w-4 h-4 text-violet-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>))}</div>
              <blockquote className="text-zinc-300 text-sm leading-relaxed mb-6 flex-1 italic">"{t.quote}"</blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{t.avatar}</div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-zinc-500 text-xs">{t.title}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}