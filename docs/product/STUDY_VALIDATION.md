# Certificação do VARYNTH Study

Branch: product/study-experience.

## Validação automatizada
- npm ci
- npm run test:study
- npx tsx src/lib/study/adaptive-plan.test.ts
- npm run docs:check
- npm run build
- Playwright: regressão comercial pública.

## Critérios de aceitação ainda pendentes
- Testar onboarding, geração, salvamento e recuperação com sessão autenticada.
- Verificar duas contas no mesmo navegador e troca de sessão.
- Preservar sessões concluídas e o conjunto de sessões após redistribuição e recarga.
- Confirmar diagnóstico Athena com dados salvos e ausência de dados no histórico sincronizado.
- Validar mobile, teclado e mensagens de erro.
- Chronos: armazenamento atualmente compartilhado; bloquear lançamento multiusuário até corrigir isolamento e migração. Detectar conflitos de intervalos, não apenas início igual.
- Verificar que alterações no Study não modificam compromissos Chronos sem confirmação.
- Perfil e plano locais não equivalem a isolamento no servidor ou sincronização entre dispositivos.
- Não publicar nem mesclar antes de revisar resultados e resolver bloqueios de segurança.

## Escopo
O workflow inicial certifica compilação, testes de algoritmos e regressão pública. Não certifica ainda o fluxo autenticado completo.
