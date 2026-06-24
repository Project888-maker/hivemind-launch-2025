import { Brain } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center"><Brain className="w-6 h-6 text-white" /></div>
              <span className="font-black text-xl text-white">Hivemind</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">The world's most advanced multi-agent AI decision platform. Built for enterprises that demand clarity.</p>
          </div>
          <div>
            <div className="text-white font-semibold mb-4 text-sm">Platform</div>
            <ul className="space-y-3">{['Agents','Features','Pricing','Security'].map(item => (<li key={item}><a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">{item}</a></li>))}</ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-4 text-sm">Company</div>
            <ul className="space-y-3">{['About','Blog','Careers','Contact'].map(item => (<li key={item}><a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">{item}</a></li>))}</ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs">© 2025 Hivemind. All rights reserved.</p>
          <div className="flex items-center gap-6">{['Privacy Policy','Terms of Service'].map(item => (<a key={item} href="#" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">{item}</a>))}</div>
        </div>
      </div>
    </footer>
  )
}