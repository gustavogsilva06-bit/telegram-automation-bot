import type { CSSProperties } from "react";
import { Activity, ArrowRight, Bot, Boxes, CheckCircle2, Gauge, ShieldCheck, Sparkles } from "lucide-react";
import "./styles.css";

const modules = ["Comandos","Fluxos","Alertas","Broadcast","Leads","Webhooks"];
const metrics = ["8 automacoes","1.9k leads","4 funis","99.9% uptime"];
const workflow = ["Mensagem recebida","Classificador","Fluxo automatizado","Resposta ou webhook"];
const stack = ["React","TypeScript","Vite","Node.js","grammY","Webhooks"];

export default function App() {
  return (
    <main className="shell" style={{ "--accent": "#229ED9" } as CSSProperties}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brandMark"><Sparkles size={22} /></div>
          <div>
            <strong>Telegram Automation Bot</strong>
            <span>Automacao</span>
          </div>
        </div>
        <nav>
          {["Overview", "Automations", "Analytics", "Settings"].map((item) => (
            <a key={item} href="#">{item}</a>
          ))}
        </nav>
      </aside>

      <section className="content">
        <header className="hero">
          <div>
            <p className="eyebrow">Production-ready portfolio project</p>
            <h1>Telegram Automation Bot</h1>
            <p>Bot de Telegram para rotinas, respostas automaticas, funis e alertas operacionais.</p>
          </div>
          <button><Bot size={18} /> Live demo</button>
        </header>

        <section className="metrics">
          {metrics.map((metric, index) => (
            <article key={metric}>
              <span>{["North Star", "Automation", "Pipeline", "Reliability"][index] ?? "Metric"}</span>
              <strong>{metric}</strong>
            </article>
          ))}
        </section>

        <section className="grid">
          <article className="panel wide">
            <div className="panelTitle"><Gauge size={18} /> Operational workflow</div>
            <div className="workflow">
              {workflow.map((step, index) => (
                <div className="step" key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step}</strong>
                  {index < workflow.length - 1 ? <ArrowRight size={18} /> : <CheckCircle2 size={18} />}
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panelTitle"><Boxes size={18} /> Modules</div>
            <div className="chips">
              {modules.map((item) => <span key={item}>{item}</span>)}
            </div>
          </article>

          <article className="panel">
            <div className="panelTitle"><ShieldCheck size={18} /> Production checklist</div>
            <ul className="checklist">
              <li>Typed domain boundaries</li>
              <li>Environment-based config</li>
              <li>Validation-ready API layer</li>
              <li>Audit and observability hooks</li>
            </ul>
          </article>

          <article className="panel wide">
            <div className="panelTitle"><Activity size={18} /> Technology stack</div>
            <div className="stack">
              {stack.map((item) => <span key={item}>{item}</span>)}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
