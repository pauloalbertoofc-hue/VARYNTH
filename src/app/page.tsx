import type { Metadata } from "next";
import Link from "next/link";
import { VARYNTH_PUBLIC_ORIGIN } from "@/lib/config/platform";

export const metadata: Metadata = {
  title: "VARYNTH | Organização de estudos e produtividade",
  description: "Crie um cronograma semanal de estudos gratuito, com disciplinas, prioridades e tempo disponível. Sem cadastro, com exportação TXT.",
  alternates: { canonical: VARYNTH_PUBLIC_ORIGIN + "/" },
  openGraph: { title: "VARYNTH | Organização de estudos e produtividade", description: "Organize sua rotina e experimente o gerador gratuito de cronogramas.", url: VARYNTH_PUBLIC_ORIGIN + "/", type: "website", locale: "pt_BR", siteName: "VARYNTH" },
  twitter: { card: "summary", title: "VARYNTH | Organização de estudos e produtividade", description: "Organize sua rotina e experimente o gerador gratuito de cronogramas." },
};

const features = [
  { name: "Estudos", label: "01 / Chronos", description: "Organize sua rotina, calendário e prazos.", href: "/modules/chronos" },
  { name: "Athena", label: "02 / Assistente", description: "Explore o assistente integrado ao ecossistema.", href: "/modules/athena" },
  { name: "Biblioteca", label: "03 / Vault", description: "Reúna materiais, referências e anotações.", href: "/modules/vault" },
  { name: "Oportunidades", label: "04 / Radar", description: "Organize editais, bolsas e oportunidades acadêmicas.", href: "/modules/opportunities" },
  { name: "Projetos", label: "05 / Workspace", description: "Acompanhe tarefas, entregas e projetos.", href: "/projects" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090b16] text-slate-100">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 py-6">
          <Link href="/" className="text-xl font-black tracking-widest text-violet-300">VARYNTH</Link>
          <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-4 text-sm">
            <a href="#recursos" className="text-slate-300 hover:text-white">Recursos</a>
            <Link href="/download" className="text-slate-300 hover:text-white">Instalar</Link>
            <Link href="/dashboard" className="rounded-lg border border-violet-400/50 px-4 py-2">Acessar plataforma</Link>
          </nav>
        </header>
        <section className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-widest text-violet-300">VARYNTH STUDY · PLANEJAMENTO GRATUITO</p>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">Transforme seu tempo disponível em <span className="text-violet-300">um plano de estudos.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">Organize suas disciplinas, defina prioridades e gere um cronograma semanal adaptado à sua rotina.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cronograma-de-estudos" className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500">Criar cronograma grátis</Link>
              <a href="#recursos" className="rounded-xl border border-white/20 px-6 py-3 font-semibold">Conhecer recursos</a>
            </div>
            <p className="mt-4 text-sm text-slate-300">Sem cadastro · Gratuito · Exportação TXT</p>
          </div>
          <div className="rounded-3xl border border-violet-400/30 bg-gradient-to-br from-violet-950/60 to-cyan-950/30 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest text-cyan-200">EXEMPLO ILUSTRATIVO</p>
            <h2 className="mt-3 text-2xl font-bold">Segunda-feira · 2 horas de estudo</h2>
            <div className="mt-6 space-y-3">
              {[{name:"Direito Constitucional",minutes:60},{name:"Português",minutes:30},{name:"Raciocínio Lógico",minutes:30}].map((item) => (
                <div key={item.name} className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111527] p-4">
                  <div className="min-w-0 flex-1"><span>{item.name}</span><div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-400" style={{width:`${item.minutes / 60 * 100}%`}} /></div></div><span className="shrink-0 text-sm text-violet-200">{item.minutes} min</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="recursos" className="scroll-mt-8 border-t border-white/10 py-16">
          <h2 className="text-3xl font-bold">Tudo conectado ao seu objetivo</h2>
          <p className="mt-3 text-slate-300">Explore os módulos existentes em uma única plataforma.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.name} href={feature.href} className="rounded-2xl border border-white/10 bg-[#121627] p-6 transition hover:border-violet-400 focus-visible:outline-2 focus-visible:outline-violet-300">
                <p className="text-xs font-semibold text-violet-300">{feature.label}</p>
                <h3 className="mt-3 text-xl font-bold">{feature.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{feature.description}</p>
                <span className="mt-5 inline-block text-sm text-cyan-200">Explorar módulo →</span>
              </Link>
            ))}
          </div>
        </section>
        <footer className="flex flex-wrap justify-between gap-4 border-t border-white/10 py-8 text-sm text-slate-400">
          <span>VARYNTH OS</span><Link href="/download">Instalação no celular e computador</Link>
        </footer>
      </div>
    </main>
  );
}
