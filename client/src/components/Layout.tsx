import { BarChart3, BrainCircuit, BriefcaseBusiness, ClipboardCheck, FileSearch, Home, LogOut, Radar, Settings, ShieldCheck, Sparkles, UsersRound } from 'lucide-react';
import { motion } from 'framer-motion';

const nav = [
  ['Dashboard', Home], ['Resume Analyzer', FileSearch], ['Job Matching', BriefcaseBusiness], ['Candidate Ranking', UsersRound],
  ['Skill Gap', Radar], ['Shortlist', ClipboardCheck], ['AI Reports', BrainCircuit], ['Analytics', BarChart3], ['Security', ShieldCheck], ['Settings', Settings]
];

export function Layout({ user, onLogout, children }: { user: any; onLogout: () => void; children: React.ReactNode }) {
  return <div className="min-h-screen ai-bg grid-wallpaper">
    <div className="flex min-h-screen">
      <aside className="hidden w-80 border-r border-slate-700/40 bg-slate-950/70 p-5 backdrop-blur-xl lg:block">
        <div className="mb-8 flex items-center gap-3 rounded-3xl border border-violet-400/20 bg-violet-500/10 p-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-cyan-900/40"><Sparkles /></div>
          <div><h1 className="text-xl font-black tracking-tight">ResumeRank AI</h1><p className="text-xs text-slate-400">Recruitment Intelligence</p></div>
        </div>
        <nav className="space-y-2">
          {nav.map(([label, Icon]: any, i) => <motion.a initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:i*.03}} key={label} href={`#${String(label).toLowerCase().replaceAll(' ','-')}`} className="group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-200">
            <Icon className="h-5 w-5 text-violet-300 group-hover:text-cyan-300" /> {label}
          </motion.a>)}
        </nav>
      </aside>
      <main className="flex-1 p-4 lg:p-8">
        <header className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border border-slate-700/40 bg-slate-950/55 p-5 backdrop-blur-xl md:flex-row md:items-center">
          <div>
            <p className="badge mb-2 inline-flex">AI hiring command center</p>
            <h2 className="text-2xl font-black text-white md:text-3xl">Welcome, {user?.name || 'Recruiter'}</h2>
            <p className="text-slate-400">Screen resumes, rank candidates, and analyze skill gaps with an AI-ready workflow.</p>
          </div>
          <button onClick={onLogout} className="flex items-center justify-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 font-semibold text-red-200 hover:bg-red-500/20"><LogOut className="h-4 w-4" /> Logout</button>
        </header>
        {children}
      </main>
    </div>
  </div>
}
