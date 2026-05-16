# ResumeRank AI — AI Resume Screening & Job Matching System

ResumeRank AI is a full-stack AI recruitment dashboard for resume screening, job description matching, candidate ranking, skill-gap analysis, shortlist management, and recruitment analytics.

The current version is a portfolio/demo system with a simulated AI matching engine and an NLP integration template. It is designed so real NLP models, PDF parsing, sentence-transformers, spaCy, or LLM APIs can be integrated later.

## Features

- Role-based demo login for Admin, Recruiter, and HR Manager
- Executive recruitment dashboard with KPIs
- Resume upload and AI-style candidate analysis workflow
- Job description matching with candidate fit score
- Skill extraction and missing-skill analysis
- Candidate ranking table
- Shortlist pipeline overview
- AI feedback report cards
- Recruitment analytics with charts
- Realtime hiring alerts using Socket.IO
- Professional dark navy/violet/cyan AI recruitment theme
- Animated UI using Framer Motion
- NLP integration template included

## Tech Stack

Frontend:
- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
- Socket.IO Client

Backend:
- Node.js
- Express
- TypeScript
- Socket.IO
- Multer for resume upload
- JWT-style demo authentication
- In-memory demo data

AI/NLP Integration:
- Demo matching engine
- Python NLP integration template
- Prepared structure for resume parsing and semantic matching

## Demo Login

Admin:

```txt
Email: admin@resumerank.ai
Password: password123
```

Recruiter:

```txt
Email: recruiter@resumerank.ai
Password: password123
```

HR Manager:

```txt
Email: hr@resumerank.ai
Password: password123
```

## Run Locally

```bash
npm install
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

## Current AI Status

The current version uses a demo AI matching engine so the full-stack app can run without external AI APIs or large NLP models.

Current status:

```txt
Frontend dashboard: Working
Backend API: Working
Resume upload flow: Working/demo
Candidate matching: Demo/simulated
Realtime alerts: Working
NLP integration template: Included
Real NLP model integration: Not connected yet
```

## Future Improvements

- Real PDF/DOCX text extraction for uploaded resumes
- NLP-based skill extraction using spaCy or transformer models
- Semantic job-resume similarity using sentence-transformers
- LLM-based candidate summary and recruiter notes
- Multiple job description management
- Candidate pipeline stages: Applied, Screened, Interview, Offered, Rejected
- Resume parsing for education, experience, skills, projects, and certifications
- Weighted matching by required skills, experience, education, and location
- Bias-aware screening reports and fairness monitoring
- Email notification for shortlisted candidates
- Interview scheduling integration with Google Calendar
- Export candidate reports as PDF
- Persistent database using MongoDB or PostgreSQL
- Secure authentication with password hashing and refresh tokens
- Role-based access control for Admin, Recruiter, and HR Manager
- File storage using Cloudinary, AWS S3, or local secure storage
- Audit logs for recruitment decisions
- API documentation using Swagger or Postman collection
- Docker and deployment support

## Security Notice

This project is for educational, portfolio, and demonstration purposes only. The current version uses demo authentication and simulated AI matching. It should not be used for real recruitment decisions without secure authentication, data privacy controls, bias/fairness review, real NLP validation, audit logging, and deployment hardening.

## GitHub Description

A full-stack AI resume screening and job matching platform built with React, TypeScript, Express, Socket.IO, Recharts, Framer Motion, and NLP integration templates for resume analysis, skill matching, candidate ranking, and recruitment analytics.
