# Isolamento de contas

Chronos, projetos, tarefas, notas, atividades e lixeira usam armazenamento global. Study usa chaves locais por conta, não autorização de servidor.

Agendamento Study → Chronos suspenso até validação. Preservar dados legados sem atribuição automática.

## Critérios de lançamento

- Inventariar leitores e escritores, incluindo Athena e lixeira.
- Resolver identidade autenticada sem fallback para outra conta.
- Separar dados e limpar estado na troca de sessão.
- Migrar dados legados somente com titularidade verificável.
- Autorizar sincronização no servidor.
- Testar duas contas, logout, restauração e histórico.
- Reativar agendamento somente após aprovação.

A contenção não resolve o isolamento global do OS. Lançamento multiusuário bloqueado.
