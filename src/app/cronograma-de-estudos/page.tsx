import type { Metadata } from "next";
import Link from "next/link";
import { VARYNTH_PUBLIC_ORIGIN } from "@/lib/config/platform";
import CommercialAnalytics from "./CommercialAnalytics";
import CommercialTracking from "./CommercialTracking";
import StudyPlanner from "./StudyPlanner";

export const metadata: Metadata = {
  title: "Gerador de cronograma de estudos gratuito | VARYNTH",
  description: "Monte um cronograma semanal de estudos com suas disciplinas, prioridades e horários disponíveis, sem cadastro.",
  alternates: { canonical: VARYNTH_PUBLIC_ORIGIN + "/cronograma-de-estudos" },
  openGraph: { title: "Gerador de cronograma de estudos gratuito | VARYNTH", description: "Monte seu plano semanal por disciplina, prioridade e tempo disponível. Exporte em TXT sem cadastro.", url: VARYNTH_PUBLIC_ORIGIN + "/cronograma-de-estudos", type: "website", locale: "pt_BR", siteName: "VARYNTH" },
  twitter: { card: "summary", title: "Gerador de cronograma de estudos gratuito | VARYNTH", description: "Monte e exporte seu plano semanal sem cadastro." },
};

export default function StudySchedulePage() {
  return <main className="min-h-screen bg-[#090b16] text-slate-100">
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <Link href="/" className="font-black tracking-widest text-violet-300">VARYNTH</Link>
        <Link href="/dashboard" className="text-sm text-violet-200">Acessar plataforma</Link>
      </header>
      <section className="py-6 sm:py-10">
        <p className="text-sm font-semibold text-violet-300">VARYNTH STUDY</p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">Gerador de cronograma de estudos</h1>
        <p className="mt-4 max-w-2xl text-slate-300">Distribua suas disciplinas pela semana de acordo com seu tempo disponível. Gratuito, sem cadastro e com processamento das disciplinas e horários no próprio navegador.</p>
      </section>
      <CommercialTracking />
      <StudyPlanner />
      <CommercialAnalytics />
      <section className="mt-12 border-t border-white/10 py-8">
        <h2 className="text-2xl font-bold">Como montar seu cronograma?</h2>
        <p className="mt-3 text-slate-300">Escolha as matérias, atribua prioridades e informe quanto tempo você realmente tem em cada dia. Reserve intervalos fora do tempo líquido informado e ajuste seu plano conforme sua evolução.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Cronograma para faculdade","Distribua as disciplinas da graduação e reserve mais tempo para as matérias difíceis."],
            ["Cronograma para concurso público","Organize as matérias do edital e ajuste as prioridades conforme seu desempenho."],
            ["Cronograma para ENEM e vestibular","Divida o tempo entre áreas do conhecimento, exercícios e revisão."],
            ["Cronograma para quem trabalha","Informe apenas o tempo disponível depois do trabalho e preserve seus períodos de descanso."],
          ].map(([title,description])=><article key={title} className="rounded-xl border border-white/10 p-4"><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm text-slate-300">{description}</p></article>)}
        </div>
        <h2 className="mt-10 text-2xl font-bold">Perguntas frequentes</h2>
        <div className="mt-4 space-y-3">
          {[
            ["Preciso criar uma conta?","Não. Você pode gerar e exportar o cronograma gratuitamente, sem cadastro."],
            ["Como funciona a prioridade?","As disciplinas de maior prioridade tendem a receber mais minutos ao longo da semana."],
            ["Posso estudar apenas alguns dias?","Sim. Informe zero minutos nos dias em que não pretende estudar."],
            ["Como guardar meu cronograma?","Use a opção de exportar TXT. A ferramenta pública não sincroniza seu plano entre dispositivos."],
          ].map(([question,answer])=><details key={question} className="rounded-xl border border-white/10 p-4"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3 text-slate-300">{answer}</p></details>)}
        </div>
        <Link href="/dashboard" className="mt-5 inline-block text-violet-300 underline">Conheça o ambiente completo do VARYNTH</Link>
      </section>
    </div>
  </main>;
}
