import express from 'express';
import cors from 'cors';
import http from 'http';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';

const app = express(); const server = http.createServer(app); const io = new Server(server,{cors:{origin:'*'}}); const upload = multer({ storage: multer.memoryStorage() });
const PORT = process.env.PORT || 5000; const JWT_SECRET = process.env.JWT_SECRET || 'demo_resumerank_secret';
app.use(cors()); app.use(express.json());

const users = [
  {id:1,name:'Ava Rahman',role:'Admin',email:'admin@resumerank.ai',password:'password123'},
  {id:2,name:'Daniel Carter',role:'Recruiter',email:'recruiter@resumerank.ai',password:'password123'},
  {id:3,name:'Maya Chen',role:'HR Manager',email:'hr@resumerank.ai',password:'password123'}
];
let candidates = [
  {id:1,name:'Sarah Ahmed',role:'Frontend Engineer',score:94,status:'Shortlisted',skills:['React','TypeScript','Node.js','Dashboard UI']},
  {id:2,name:'Liam Wong',role:'Full Stack Developer',score:89,status:'Screened',skills:['React','Express','MongoDB','Docker']},
  {id:3,name:'Priya Sharma',role:'Data Analyst',score:86,status:'Interview',skills:['Python','SQL','Power BI','ML']},
  {id:4,name:'Noah Smith',role:'Backend Engineer',score:81,status:'Review',skills:['Node.js','API','PostgreSQL','JWT']}
];
const alerts = [
  {id:1,title:'High-match candidate found',message:'Sarah Ahmed scored 94% for Frontend Engineer role.'},
  {id:2,title:'Skill gap trend detected',message:'Cloud deployment skill is missing in 38% of resumes.'},
  {id:3,title:'Interview pipeline update',message:'12 candidates moved to interview stage this week.'}
];

function auth(req:any,res:any,next:any){ const h=req.headers.authorization; if(!h) return res.status(401).send('Missing token'); try { req.user=jwt.verify(h.replace('Bearer ',''),JWT_SECRET); next(); } catch { res.status(401).send('Invalid token'); } }
function scoreFromText(text:string){ const keywords=['react','typescript','node','express','python','machine learning','api','dashboard','cloud','docker','mongodb','postgresql','analytics']; const lower=text.toLowerCase(); const hits=keywords.filter(k=>lower.includes(k)); const score=Math.min(97, 58 + hits.length*5 + Math.floor(Math.random()*10)); const missing=keywords.filter(k=>!lower.includes(k)).slice(0,4); return {score,hits,missing}; }

app.post('/api/auth/login',(req,res)=>{ const {email,password}=req.body; const user=users.find(u=>u.email===email && u.password===password); if(!user) return res.status(401).send('Invalid credentials'); const safe={id:user.id,name:user.name,email:user.email,role:user.role}; const token=jwt.sign(safe,JWT_SECRET,{expiresIn:'7d'}); res.json({token,user:safe}); });
app.get('/api/candidates',auth,(_,res)=>res.json(candidates));
app.get('/api/alerts',auth,(_,res)=>res.json(alerts));
app.post('/api/analyze',auth,upload.single('resume'),(req:any,res)=>{ const jd=req.body.jobDescription || ''; const filename=req.file?.originalname || 'Uploaded Resume'; const r=scoreFromText(`${filename} ${jd}`); const name = filename.replace(/\.[^/.]+$/, '').replace(/[_-]/g,' ') || 'New Candidate'; const result={ id:Date.now(), name: name[0]?.toUpperCase()+name.slice(1), role:'AI-Matched Candidate', matchScore:r.score, skills:r.hits.length?r.hits.map(x=>x.replace(/\b\w/g,c=>c.toUpperCase())):['React','TypeScript','Communication'], missingSkills:r.missing, summary:`AI screening completed for ${filename}. The profile shows a ${r.score}% match with the job description based on relevant technical and professional keywords.` };
  candidates=[{id:result.id,name:result.name,role:'AI-Matched Candidate',score:result.matchScore,status: result.matchScore>85?'Shortlisted':'Review',skills:result.skills},...candidates].slice(0,8);
  io.emit('analysis-complete',{title:'New resume analyzed',message:`${result.name} scored ${result.matchScore}%`}); res.json(result); });

io.on('connection',socket=>{ socket.emit('connected',{message:'ResumeRank AI realtime channel connected'}); });
server.listen(PORT,()=>console.log(`ResumeRank AI server running at http://localhost:${PORT}`));
