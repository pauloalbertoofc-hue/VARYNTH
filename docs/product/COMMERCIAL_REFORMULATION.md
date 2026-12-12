# VARYNTH — Reformulação comercial v0.1
Data: 2026-12-11. Direção aprovada para iniciar; hipóteses comerciais ainda não validadas.

## Visão
Preservar o OS pessoal e a arquitetura existente, mas vender resultados: estudar, organizar e avançar. Público inicial: universitários e concurseiros brasileiros, especialmente quem concilia trabalho e estudos. Expandir para profissionais após validação. Não remover módulos existentes nem prometer recursos não testados.

## Evidência preliminar
Consulta OpenSEO Brasil, português, 22 termos (estimativas mensais; não compradores): cronograma de estudos 8.100, IA para estudar 8.100, agenda online 6.600, editais abertos 3.600, gerenciador de projetos 2.900, planner digital 2.400, organizador de tarefas 1.900, resumir PDF 1.000, organizador pessoal 50. Dificuldade SEO estimada: cronograma, IA para estudar e resumir PDF 0/100; gerenciador de projetos 7/100. Não implica garantia de ranking ou pagamento. Fonte: https://app.openseo.so/p/699bab5a-263d-4264-8e90-8ea2bafe4041/keywords . Concorrentes de referência: Notion, Obsidian, NotebookLM, Todoist, Motion, ClickUp, ChatGPT e Jusbrasil.

## Arquitetura de produto
| Experiência | Módulos |
|---|---|
| Study | Chronos, Vault, Research |
| Work | Projects, People, Chronos |
| Radar | Opportunities |
| Studio | Studio, Forge |
| Knowledge | Vault, Graph, Knowledge |

Athena transversal; uma conta e infraestrutura compartilhada. Codex, LigaHub, Music e demais módulos preservados. Priorizar Study; demais experiências progressivas.

## Experiência e esboços textuais
Identidade futurista, fundo azul-marinho, violeta e ciano como acentos, contraste acessível, responsividade, português claro. Nomes comerciais em português acompanhados dos nomes internos quando útil.
```
LANDING
[VARYNTH] Recursos | Planos | Entrar
Sua vida. Seu conhecimento. Seu próximo nível.
Estude, organize e avance.
[Experimentar gratuitamente]
[Cronograma] [IA acadêmica] [Biblioteca] [Radar]
Como funciona | Planos | FAQ
```
```
DASHBOARD
[Início | Estudos | Athena | Biblioteca | Radar | Projetos | Mais]
Olá!                 [Próxima sessão]
[Meta semanal] [Tarefas] [Oportunidades]
Hoje: lista de atividades e ações rápidas
Projetos ativos | Progresso | Alertas
```
Mobile: início, estudos, Athena, biblioteca e mais; conteúdo prioritário antes de métricas decorativas. Onboarding: perfil (universitário/concurseiro/profissional), objetivo, disponibilidade, primeiro plano útil. Permitir pular e editar preferências. Fluxo: planejar → estudar → organizar materiais → descobrir oportunidades → executar projetos → avaliar progresso. Athena deve sugerir mudanças de agenda com controle do usuário e respeitar permissões.

## Aquisição e monetização
Páginas públicas indexáveis, úteis sem cadastro: gerador de cronograma (primeiro), fichamentos, referências ABNT, calculadora de horas, resumo de PDF, buscador de editais, tarefas e mapas mentais. Validar demanda específica antes de construir cada ferramenta. CTA para salvar plano em conta.
Free: cronograma, tarefas, projetos e biblioteca básicos, radar básico, cota experimental de IA. Pro: hipótese R$19,90/mês, planejamento avançado, pesquisa documental, alertas e automações; limites dependem de custo real. Não prometer IA ilimitada. Licenças institucionais em fase posterior. Exemplo hipotético: 5.000 ativos × 3% × R$19,90 = R$2.985 brutos/mês, não previsão.

## Roadmap e critérios de aceite
- [ ] 01 Auditoria: inventariar rotas, autenticação, persistência, permissões, testes, documentação e funcionamento real; distinguir ativo no registro de operacional.
- [ ] 02 Landing: mensagem clara, CTA funcional, mobile, metadados e indexação; preservar acesso ao dashboard.
- [ ] 03 Navegação: agrupar módulos, manter URLs e compatibilidade.
- [ ] 04 Onboarding: perfil, objetivo e disponibilidade persistidos com consentimento.
- [ ] 05 Study: fluxo Chronos/Vault/Athena; verificar fontes, limites e confirmação de mutações.
- [ ] 06 Ferramenta pública: cronograma utilizável sem cadastro, opção de salvar, medir conversão sem coletar dados desnecessários.
- [ ] 07 Validação: entrevistar usuários, testar usabilidade, buscar 10 clientes dispostos a pagar; medir ativação, retenção D7/D30 e conversão.
- [ ] 08 Assinaturas: somente após validação de custo, segurança, cobrança e proposta de valor.

## Governança
Evitar expansão de escopo antes de validar a primeira experiência. Não confundir volume de busca com demanda pagante. Implementação → testes → documentação técnica → documentação de uso → ADR quando necessário → changelog, conforme README. Executar docs:check e demais verificações aplicáveis. Não publicar dados pessoais, segredos ou métricas fictícias como reais. Esboços são propostas, não telas implementadas.
