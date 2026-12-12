# Isolamento de contas — Study e Chronos

## Contenção
O Study não escreve mais no calendário compartilhado. Nenhum dado legado é apagado ou atribuído automaticamente a uma conta.

## Auditoria
useVarynthStore usa STORAGE_KEYS.CHRONOS para leitura, criação, atualização, exclusão e restauração da lixeira. A lixeira e o registro de atividades também são compartilhados. Trocar apenas a chave do calendário não resolve vazamentos indiretos.

## Migração proposta
1. Identidade autenticada estável, sem fallback para proprietário em caso de erro.
2. Repositório de eventos por conta, incluindo lixeira e auditoria.
3. Inventariar outros consumidores das chaves legadas e adaptar todos.
4. Manter dados legados em quarentena; importação somente após verificação de titularidade e confirmação explícita.
5. Limpar estado em troca de sessão e impedir operações durante carregamento.
6. Para comercialização, autorização no servidor em todas as operações; localStorage não é fronteira de segurança.
7. Testar contas A/B, logout, troca de sessão, restauração, falhas de autenticação e migração sem perda.

## Bloqueio de lançamento
Não reativar integração Study/Chronos nem declarar isolamento completo antes de testes de autorização e revisão dos demais módulos compartilhados.
