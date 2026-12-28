// ─────────────────────────────────────────────────────────────
//  Every word, link and project on the site lives in this file.
//  The page, the search/link-preview tags and the "Ask my AI"
//  chatbot all read from it, so a fact only changes in one place.
//
//  Headings: `accent` is the part shown in orange. The full stop
//  at the end is added for you.
//
//  Images: drop a file with one of these names into /public and it
//  replaces the built-in artwork (.avif, .webp, .png or .jpg):
//    umesh                      your photo (see `photo` below)
//    hero-swirl, about, education
//    skills-ai, skills-backend, skills-data
//    projects/<slug>            a project's cover image
// ─────────────────────────────────────────────────────────────

type Heading = { text: string; accent: string }

export const person = {
  name: 'Umesh Sharma',
  firstName: 'Umesh',
  location: 'Bangalore, India',
}

export const links = {
  email: 'sharmaumesh8383@gmail.com',
  github: 'https://github.com/UmeshGit125',
  linkedin: 'https://www.linkedin.com/in/umesh-sharma--/',
  resume: '/Umesh_Sharma_Resume.pdf', // the file in /public
}

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
]

export const hero = {
  lines: ['AI / ML', 'ENGINEER'],
  accent: 'LLMs & AGENTS',
  text: 'I build LLM products end to end: RAG pipelines, AI agents and FastAPI backends that run in production.',
}

// The photo itself is src/assets/art/umesh. To change it, add /public/umesh.png (or
// .webp) with the background removed, so the orange swirl shows behind you. A plain
// /public/umesh.jpg works too and is shown in a rounded frame.
export const photo = {
  alt: 'Portrait of Umesh Sharma',
}

// Browser tab title and the text shown by Google, LinkedIn, WhatsApp…
export const seo = {
  title: 'Umesh Sharma: AI/ML Engineer (LLMs, RAG, Agents)',
  description: hero.text,
  imageAlt: 'Umesh Sharma, AI / ML engineer: LLMs and agents',
}

export const about = {
  label: 'About',
  heading: { text: 'I turn LLMs into', accent: 'working products' } satisfies Heading,
  imageAlt: 'A field of pale grey blocks with a single tall orange block rising above them',
  text: "Data Science & AI undergraduate at IIT Madras, also studying Computer Science at PW Institute of Innovation. At PW LeapX I build LLM-powered applications, ML pipelines and FastAPI services. On my own time I'm building AgentReplay, an open-source tool for regression-testing AI agents.",
  stats: [
    { value: '1st', label: 'PWIOI Data Hackathon' },
    { value: '4+', label: 'AI systems built' },
    { value: '2', label: 'Degrees in progress' },
  ],
}

export const experience = {
  label: 'Experience',
  role: 'Data Science Intern',
  company: 'PW LeapX',
  heading: { text: 'Data Science Intern at', accent: 'PW LeapX' } satisfies Heading,
  period: 'Mar 2026 – Present',
  place: 'Bangalore',
  points: [
    'Building LLM-powered applications and end-to-end ML pipelines for real NLP and automation use cases.',
    'Developing FastAPI backend services with a modular architecture, REST APIs and authentication.',
    'Integrating AI models into production workflows, and designing, testing and optimizing them with the team.',
  ],
}

export const skills = {
  label: 'Technical skills',
  heading: { text: 'Models, pipelines and', accent: 'the backend behind them' } satisfies Heading,
  cards: [
    { title: 'AI & LLMs', text: 'RAG, LangChain, LangGraph, Prompt engineering, Whisper', image: 'skills-ai', alt: 'An orange four-pointed spark beside two smaller grey ones' },
    { title: 'Backend', text: 'Python, FastAPI, PostgreSQL, REST APIs', image: 'skills-backend', alt: 'A stack of pale slabs with one orange layer' },
    { title: 'Data & Infra', text: 'Qdrant, Docker, n8n, GCP, AWS S3', image: 'skills-data', alt: 'A cube built from small blocks, with one orange block lifted out' },
  ],
  lists: [
    { title: 'Languages', text: 'Python, SQL, TypeScript (basic), C (basic)' },
    { title: 'Tools', text: 'Git, GitHub, VS Code, Streamlit, Ollama' },
    { title: 'Concepts', text: 'Retrieval-augmented generation, agents & tool calling, ML pipelines' },
  ],
}

// Pipeline step types. Each has its own style in the "How it works" diagram
export type FlowKind = 'io' | 'ai' | 'logic' | 'data'

export type Project = {
  slug: string // also the cover image name: /public/projects/<slug>.png
  title: string
  badge: string
  text: string
  stack: string[]
  coverAlt: string
  link?: string // personal projects: the card opens this page
  flow?: { label: string; kind: FlowKind }[] // work projects: the card opens this diagram
  highlights?: string[]
}

export const projects: { label: string; heading: Heading; items: Project[] } = {
  label: 'Projects',
  heading: { text: "Things I've", accent: 'built' },
  items: [
    {
      slug: 'agentreplay',
      title: 'AgentReplay',
      badge: 'Open source · In progress',
      text: 'Record, replay and regression-test LLM agents. Catches behaviour changes when prompts or models change, before users do.',
      stack: ['Python', 'Pydantic', 'SQLite', 'Typer', 'pytest', 'GitHub Actions'],
      coverAlt: 'A row of identical standing panels with one orange panel turned out of line',
      link: 'https://github.com/UmeshGit125/agentreplay',
    },
    // The next three are company work: no repository links, internal names, prompts or data
    {
      slug: 'souli',
      title: 'Souli: voice companion',
      badge: 'Built at PW LeapX',
      text: 'An emotionally aware voice companion: Whisper transcription, embedding-based emotion detection and RAG over counselling data.',
      stack: ['Python', 'Qdrant', 'Ollama', 'Whisper'],
      coverAlt: 'White rounded bars forming a voice waveform on orange',
      flow: [
        { label: 'Voice input', kind: 'io' },
        { label: 'Whisper speech-to-text', kind: 'ai' },
        { label: 'Emotion embeddings', kind: 'ai' },
        { label: 'State machine', kind: 'logic' },
        { label: 'Qdrant retrieval', kind: 'data' },
        { label: 'LLM on Ollama', kind: 'ai' },
        { label: 'Empathetic reply', kind: 'io' },
      ],
      highlights: [
        'Built an emotionally aware conversational AI system using a multi-phase state machine for structured dialogue flow.',
        'Designed a RAG pipeline with Qdrant and sentence-transformers for semantic retrieval from counselling data.',
        'Implemented embedding-based classification to map user inputs into predefined emotional states.',
        'Developed a real-time speech pipeline using Whisper for transcription and an LLM for responses.',
      ],
    },
    {
      slug: 'calllens',
      title: 'CallLens: call auditing',
      badge: 'Built at PW LeapX',
      text: 'LLM system that scores call transcripts against a rubric and flags issues, replacing manual review.',
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLMs'],
      coverAlt: 'An orange magnifying lens over rows of grey transcript lines, lighting up the lines beneath it',
      flow: [
        { label: 'Call transcript', kind: 'io' },
        { label: 'FastAPI', kind: 'logic' },
        { label: 'NLP preprocessing', kind: 'logic' },
        { label: 'LLM analysis', kind: 'ai' },
        { label: 'Role-based scoring', kind: 'logic' },
        { label: 'PostgreSQL', kind: 'data' },
        { label: 'Quality report', kind: 'io' },
      ],
      highlights: [
        'Built an LLM-powered system for automated call auditing and quality evaluation from transcribed conversations.',
        'Used LLMs to analyze call transcripts and generate structured quality insights.',
        'Designed pipelines for processing and analyzing conversational data using NLP techniques.',
        'Implemented role-based analysis logic to support different evaluation perspectives.',
      ],
    },
    {
      slug: 'agent-assistant',
      title: 'AI agent assistant',
      badge: 'Built at PW LeapX',
      text: 'Turns natural-language requests into multi-step actions with structured tool calling and deterministic execution.',
      stack: ['n8n', 'LLaMA 4', 'Groq'],
      coverAlt: 'An orange sphere joined by rods to six different grey shapes',
      flow: [
        { label: 'User request', kind: 'io' },
        { label: 'LLaMA 4 on Groq', kind: 'ai' },
        { label: 'Intent parsing', kind: 'ai' },
        { label: 'Tool calling', kind: 'logic' },
        { label: 'Deterministic executor', kind: 'logic' },
        { label: 'Task completed', kind: 'io' },
      ],
      highlights: [
        'Built an LLM-based assistant that automates multi-step tasks using structured tool calling.',
        'Designed prompt strategies for reliable task execution and intent handling.',
        'Implemented deterministic execution logic to reduce ambiguity and improve automation accuracy.',
      ],
    },
  ],
}

export const education = {
  label: 'Education and certifications',
  heading: { text: 'Two degrees.', accent: 'One focus' } satisfies Heading,
  imageAlt: 'A ribbed grey ring with one orange section, circled by a streak of orange light',
  rows: [
    { title: 'B.S. (Hons) Data Science & AI', detail: 'IIT Madras · 2024–2028' },
    { title: 'UG Computer Science', detail: 'PW Institute of Innovation · 2023–2027 · 1st place, PWIOI Data Hackathon' },
    { title: 'Machine Learning Bootcamp', detail: 'Udemy' },
    { title: 'SQL Certification', detail: 'Simplilearn' },
  ],
}

export const contact = {
  heading: { text: "Let's", accent: 'build something' } satisfies Heading,
  text: 'Open to remote AI engineering internships · overlap with US, UK, Europe and Australia hours.',
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive
  // form messages by email. Left empty, the form opens the visitor's mail app.
  formEndpoint: '',
}

export const chat = {
  button: 'Ask my AI',
  subtitle: `Questions about ${person.firstName}'s work`,
  greeting: `Hi! I'm ${person.firstName}'s AI assistant. Ask me about ${person.firstName}'s projects, skills, experience or availability.`,
  suggestions: [
    `What has ${person.firstName} built?`,
    'What is the tech stack?',
    'What is AgentReplay?',
    `Is ${person.firstName} open to roles?`,
  ],
  disclaimer: `AI-generated answers. Check important details with ${person.firstName}.`,
  // Extra facts for the assistant that are not written out on the page
  focus: 'LLM apps, RAG, AI agents, automation, FastAPI backends',
  lookingFor:
    'Remote AI engineering / software internships with early-stage startups. Comfortable overlapping with US, UK, Europe and Australia hours.',
}
