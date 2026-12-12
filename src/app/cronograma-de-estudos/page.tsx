import type { Metadata } from "next";
import Link from "next/link";
import { VARYNTH_PUBLIC_ORIGIN } from "@/lib/config/platform";
import StudyPlanner from "./StudyPlanner";

export const metadata: Metadata = {
  title: "Gerador de cronograma de estudos gratuito | VARYNTH",
  description: "Monte um cronograma semanal de estudos com suas disciplinas, prioridades e horários disponíveis, sem cadastro.",
  alternates: { canonical: VARYNTH_PUBLIC_ORIGIN + "/cronograma-de-estudos" },
};

export default function StudySchedulePage() {
  return <main className="min-h-screen bg-[#090b16] text-slate-100">
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <Link href="/" className="font-black tracking-widest text-violet-300">VARYNTH</Link>
        <Link href="/dashboard" className="text-sm text-violet-200">Acessar plataforma</Link>
      </header>
      <section className="py-10">
        <p className="text-sm font-semibold text-violet-300">VARYNTH STUDY</p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">Gerador de cronograma de estudos</h1>
        <p className="mt-4 max-w-2xl text-slate-300">Distribua suas disciplinas pela semana de acordo com seu tempo disponível. Gratuito, sem cadastro e sem enviar seus dados a um servidor.</p>
      </section>
      <StudyPlanner />
      <section className="mt-12 border-t border-white/10 py-8">
        <h2 className="text-2xl font-bold">Como montar seu cronograma?</h2>
        <p className="mt-3 text-slate-300">Escolha as matérias, atribua prioridades e informe quanto tempo você realmente tem em cada dia. Reserve intervalos fora do tempo líquido informado e ajuste seu plano conforme sua evolução.</p>
        <Link href="/dashboard" className="mt-5 inline-block text-violet-300 underline">Conheça o ambiente completo do VARYNTH</Link>
      </section>
    </div>
  </main>;
}
