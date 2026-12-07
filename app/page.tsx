import ContactForm from "@/components/ContactForm";
import { PanelsTopLeft, Workflow, Blocks, BrainCircuit } from "lucide-react";

const projects = [
  { n: "01", type: "FULL-STACK PRODUCT CONCEPT", title: "FlowDash Analytics", preview: "/work/flowdash.svg", alt: "Illustrative analytics dashboard with revenue, user, subscription, and channel metrics", desc: "A SaaS analytics dashboard concept for tracking business performance through clear metrics, revenue trends, and channel insights.", stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"], result: "Illustrative concept" },
  { n: "02", type: "WEB APPLICATION CONCEPT", title: "TaskFlow Manager", preview: "/work/taskflow.svg", alt: "Illustrative project management dashboard with project status and progress", desc: "A collaborative project management concept that helps teams organize work, monitor progress, and keep delivery visible.", stack: ["React", "TypeScript", "REST API"], result: "Illustrative concept" },
  { n: "03", type: "BACKEND & API CONCEPT", title: "APIMon Monitor", preview: "/work/apimon.svg", alt: "Illustrative API monitoring dashboard with request volume, success rate, and status codes", desc: "An API observability concept for monitoring request volume, response times, service health, and error rates.", stack: ["Node.js", "SQL", "API Design"], result: "Illustrative concept" }
];
const groups = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Astro", "Tailwind CSS", "Accessible UI"] },
  { name: "Backend", items: ["Node.js", "NestJS", "Express.js", "REST APIs", "Python", "Authentication"] },
  { name: "Data & quality", items: ["PostgreSQL", "SQL", "Database Design", "Testing", "Debugging", "Code Review"] },
  { name: "Engineering", items: ["C++", "C#", "Git", "System Design", "Technical Documentation"] },
  { name: "Blockchain", items: ["Solidity", "Ethereum", "Smart Contracts", "Hardhat", "Ethers.js", "Web3.js"] },
  { name: "AI & model training", items: ["PyTorch", "TensorFlow", "Hugging Face", "Jupyter", "NumPy", "Pandas", "Dataset Annotation", "LLM Evaluation", "Prompt Engineering"] }
];
const skillIcons: Record<string, string> = {
  "React": "devicon-react-original", "Next.js": "devicon-nextjs-original", "TypeScript": "devicon-typescript-plain",
  "JavaScript": "devicon-javascript-plain", "Astro": "devicon-astro-plain", "Tailwind CSS": "devicon-tailwindcss-original",
  "Accessible UI": "devicon-html5-plain", "Node.js": "devicon-nodejs-plain", "NestJS": "devicon-nestjs-plain",
  "Express.js": "devicon-express-original", "REST APIs": "devicon-fastapi-plain", "Python": "devicon-python-plain",
  "Authentication": "devicon-oauth-plain", "PostgreSQL": "devicon-postgresql-plain", "SQL": "devicon-azuresqldatabase-plain",
  "Database Design": "devicon-mysql-plain", "Testing": "devicon-jest-plain", "Debugging": "devicon-vscode-plain",
  "Code Review": "devicon-github-original", "C++": "devicon-cplusplus-plain", "C#": "devicon-csharp-plain",
  "Git": "devicon-git-plain", "System Design": "devicon-architecture-plain", "Technical Documentation": "devicon-markdown-original",
  "Solidity": "devicon-solidity-plain", "Ethereum": "devicon-ethereum-original", "Smart Contracts": "devicon-solidity-plain",
  "Hardhat": "devicon-hardhat-plain", "Ethers.js": "devicon-javascript-plain", "Web3.js": "devicon-javascript-plain",
  "PyTorch": "devicon-pytorch-original", "TensorFlow": "devicon-tensorflow-original", "Hugging Face": "devicon-python-plain",
  "Jupyter": "devicon-jupyter-plain", "NumPy": "devicon-numpy-plain", "Pandas": "devicon-pandas-plain",
  "Dataset Annotation": "devicon-dataspell-plain", "LLM Evaluation": "devicon-python-plain", "Prompt Engineering": "devicon-openai-plain"
};

export default function Home() {
  return <main>
    <header className="header"><a className="logo" href="#home">SK<span>.</span></a><nav><a href="#about">About</a><a href="#work">Work</a><a href="#expertise">Expertise</a><a href="#contact">Contact</a></nav><a className="nav-cta" href="#contact">Let&apos;s talk <b>↗</b></a></header>
    <section className="hero wrap" id="home">
      <div className="hero-copy"><div className="eyebrow"><i/> FULL-STACK SOFTWARE DEVELOPER</div><h1>Building digital<br/><em>things that work.</em></h1>
        <p className="intro">I&apos;m <strong>Shinji Kato</strong> — a developer who turns complex ideas into thoughtful, reliable digital experiences, from the first interface to the systems behind it.</p>
        <div className="actions"><a className="button" href="#work">Explore selected work <b>↘</b></a><a className="simple-link" href="#contact">Start a conversation <b>↗</b></a></div>
        <div className="facts"><div><small>CRAFT</small><strong>Full-stack development</strong></div><div><small>APPROACH</small><strong>Thoughtful engineering</strong></div><div><small>OPEN TO</small><strong>Great collaborations</strong></div></div>
      </div>
      <div className="visual" aria-label="Abstract code-inspired illustration"><div className="halo"/><div className="ring r1"/><div className="ring r2"/><div className="editor"><div className="editor-top"><i/><i/><i/><span>product.ts</span></div><div className="code"><p><small>01</small> <b>const</b> product = &#123;</p><p><small>02</small> &nbsp; purpose: <em>&quot;solve&quot;</em>,</p><p><small>03</small> &nbsp; experience: <em>&quot;simple&quot;</em>,</p><p><small>04</small> &nbsp; quality: <strong>true</strong>,</p><p><small>05</small> &nbsp; impact: <em>&quot;meaningful&quot;</em></p><p><small>06</small> &#125;;</p><p className="comment"><small>07</small> // keep making it better ↗</p></div></div><span className="float f1">DESIGNED WITH INTENTION</span><span className="float f2">UI ↔ SYSTEMS</span><span className="visual-index">01 — 04</span></div>
      <div className="scroll"> <i/> SCROLL TO EXPLORE</div>
    </section>
    <div className="band"><div className="wrap band-inner"><small>ENGINEERING WITH INTENTION</small><p>Good software should feel simple to use — and be solid underneath.</p><small>01 / 04</small></div></div>
    <section className="wrap section" id="about"><div className="kicker">01 / ABOUT</div><div className="two-col"><h2>Curiosity in the details.<br/><em>Clarity in the outcome.</em></h2><div className="body-copy"><p className="lead">I enjoy building products where thoughtful user experiences meet dependable engineering.</p><p>My approach starts with understanding the problem, the people using the product, and the constraints around it. From there, I work across interfaces, APIs, and data to create software that is clear, useful, and built to evolve.</p><p>I value readable code, practical architecture, careful debugging, and continuous improvement. The goal is not just to ship features — it is to make the whole product work better.</p><a className="simple-link" href="https://github.com/gabrielsgit26" target="_blank" rel="noreferrer">GitHub profile <b>↗</b></a></div></div></section>
    <section className="work-section" id="work"><div className="wrap section"><div className="kicker">02 / SELECTED WORK</div><div className="heading-row"><h2>Work that makes<br/><em>an impact.</em></h2><p></p></div><div className="projects">{projects.map(p=><article className="project" key={p.n}><div className="project-preview"><img src={p.preview} alt={p.alt} loading="lazy" /></div><div className="project-info"><div className="project-title-row"><span className="number">{p.n}</span><small className="type">{p.type}</small><span className="project-arrow" aria-hidden="true">↗</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="result"><span className="status-dot" /> <strong>{p.result}</strong></div></div></article>)}</div></div></section>
    <section className="wrap section" id="expertise"><div className="kicker">03 / EXPERTISE</div><div className="heading-row"><h2>The tools behind<br/><em>the thinking.</em></h2><p></p></div><div className="skills">{groups.map((g,i)=><div className="skill" key={g.name}><small>0{i+1}</small><h3>{g.name}</h3><div className="skill-icons">{g.items.map(x=><div className="skill-icon-item" key={x}><span className="skill-icon">{x === "Next.js" ? <PanelsTopLeft aria-hidden="true" /> : x === "System Design" ? <Workflow aria-hidden="true" /> : ["Solidity", "Ethereum", "Smart Contracts", "Hardhat", "Ethers.js", "Web3.js"].includes(x) ? <Blocks aria-hidden="true" /> : ["Hugging Face", "Dataset Annotation", "LLM Evaluation", "Prompt Engineering"].includes(x) ? <BrainCircuit aria-hidden="true" /> : <i className={skillIcons[x] || "devicon-devicon-plain"} aria-hidden="true" />}</span><span>{x}</span></div>)}</div></div>)}</div></section>
    <section className="process"><div className="wrap section"><div className="kicker">HOW I WORK</div><div className="two-col"><h2>Make the complex<br/><em>feel clear.</em></h2><div className="steps">{[["01","Understand","Get close to the problem, users, and constraints before choosing a solution."],["02","Shape the approach","Turn complexity into clear architecture, useful interfaces, and achievable steps."],["03","Build with care","Write maintainable code, test important paths, and treat reliability as a feature."],["04","Keep improving","Learn from feedback, refine the product, and leave systems easier to evolve."]].map(s=><div key={s[0]}><small>{s[0]}</small><section><h3>{s[1]}</h3><p>{s[2]}</p></section></div>)}</div></div></div></section>
    <section className="wrap section contact" id="contact"><div className="kicker">04 / CONTACT</div><div className="two-col"><div><h2>Have a good<br/><em>problem to solve?</em></h2><p className="contact-intro">Open to thoughtful collaborations, interesting engineering challenges, and conversations about building useful products.</p><a className="simple-link" href="https://github.com/gabrielsgit26" target="_blank" rel="noreferrer">GitHub <b>↗</b></a></div><ContactForm/></div></section>
    <footer className="footer"><a className="logo" href="#home">SK<span>.</span></a><span>Designed & built with care.</span><span>© {new Date().getFullYear()} Shinji Kato</span></footer>
  </main>;
}
