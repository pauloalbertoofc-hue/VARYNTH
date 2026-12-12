import Link from "next/link";
import { PageLayout } from "@/components/layout/PageLayout";
import ReviewDeck from "./ReviewDeck";
import StudyOnboarding from "./StudyOnboarding";

const destinations = [
  { title: "Agenda e foco", description: "Organize compromissos e sessões no Chronos.", href: "/modules/chronos" },
  { title: "Biblioteca", description: "Consulte suas notas e materiais no Vault.", href: "/modules/vault" },
  { title: "Pesquisa acadêmica", description: "Organize evidências e referências.", href: "/modules/research" },
  { title: "Oportunidades", description: "Acompanhe editais e concursos.", href: "/modules/opportunities" },
  { title: "Athena", description: "Abra sua central de assistência.", href: "/modules/athena" },
];

export default function StudyPage() {
  return <PageLayout title="Study" subtitle="Seu espaço de estudos">
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 to-[#111527] p-6 sm:p-8">
        <p className="text-sm font-semibold text-violet-300">VARYNTH STUDY</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Estude com direção.</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Planeje sua semana e acesse suas ferramentas acadêmicas em um único espaço.</p>
      </section>
      <section aria-label="Ferramentas de estudo" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map(item => <Link key={item.href} href={item.href} className="rounded-xl border border-white/10 bg-[#15182a] p-5 hover:border-violet-400 focus-visible:outline focus-visible:outline-violet-400">
          <h2 className="font-bold text-white">{item.title}</h2>
          <p className="mt-2 text-sm text-slate-300">{item.description}</p>
        </Link>)}
      </section>
      <ReviewDeck />
      <section aria-labelledby="weekly-planner">
        <h2 id="weekly-planner" className="mb-2 text-2xl font-bold text-white">Planejamento semanal</h2>
        <p className="mb-5 text-sm text-slate-300">Gere, exporte e acompanhe seu plano. Contas identificadas podem salvar e recuperar o progresso neste navegador; a sincronização com a agenda ainda não está disponível.</p>
        <StudyOnboarding />
      </section>
    </div>
  </PageLayout>;
}
