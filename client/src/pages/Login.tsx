import { BrainCircuit, Lock, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { api } from '../utils/api';

export function Login({ onLogin }: { onLogin: (u:any)=>void }) {
  const [email,setEmail]=useState('admin@resumerank.ai');
  const [password,setPassword]=useState('password123');
  const [error,setError]=useState('');
  async function submit(e:React.FormEvent){ e.preventDefault(); setError(''); try { const data:any = await api('/auth/login',{method:'POST',body:JSON.stringify({email,password})}); localStorage.setItem('rr_token',data.token); onLogin(data.user);} catch { setError('Invalid login or backend is not running.'); } }
  return <div className="min-h-screen ai-bg grid-wallpaper flex items-center justify-center p-6">
    <motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <div className="card scan-line p-8 lg:p-12">
        <div className="mb-8 inline-flex items-center gap-3 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-3"><BrainCircuit className="text-cyan-300"/><span className="font-bold text-cyan-100">AI Resume Intelligence</span></div>
        <h1 className="mb-5 text-5xl font-black leading-tight text-white lg:text-7xl">Rank better candidates with AI-ready screening.</h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-300">Upload resumes, match them against job descriptions, detect skill gaps, and generate recruiter-friendly analysis reports from one animated command center.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {['Semantic Matching','Skill Gap Analysis','Candidate Ranking'].map(x=><div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4 text-sm font-semibold text-violet-100" key={x}>{x}</div>)}
        </div>
      </div>
      <form onSubmit={submit} className="card p-7 lg:p-9">
        <div className="mb-8 text-center"><div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-400"><Sparkles /></div><h2 className="text-3xl font-black text-white">Sign in</h2><p className="text-slate-400">Use the demo recruitment workspace</p></div>
        <label className="mb-2 block text-sm font-semibold text-slate-300">Email</label>
        <div className="mb-5 flex items-center gap-3 rounded-2xl border border-slate-700/80 bg-slate-950/60 px-4 focus-within:border-cyan-400 focus-within:ring-4 focus-within:ring-cyan-500/10"><Mail className="h-5 w-5 shrink-0 text-cyan-300"/><input className="w-full bg-transparent py-3 text-slate-100 outline-none" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <label className="mb-2 block text-sm font-semibold text-slate-300">Password</label>
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-slate-700/80 bg-slate-950/60 px-4 focus-within:border-cyan-400 focus-within:ring-4 focus-within:ring-cyan-500/10"><Lock className="h-5 w-5 shrink-0 text-violet-300"/><input className="w-full bg-transparent py-3 text-slate-100 outline-none" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        {error && <p className="mb-4 rounded-2xl bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
        <button className="btn w-full">Enter AI Hiring Console</button>
        <div className="mt-6 rounded-2xl border border-slate-700/60 bg-slate-950/50 p-4 text-sm text-slate-300"><b>Demo:</b><br/>admin@resumerank.ai / password123<br/>recruiter@resumerank.ai / password123<br/>hr@resumerank.ai / password123</div>
      </form>
    </motion.div>
  </div>
}
