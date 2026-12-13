# VARYNTH — Critérios de lançamento

Estado: BLOQUEADO até evidências de aprovação. Branch de consolidação: product/study-experience. Não publicar previews nem criar branches adicionais por funcionalidade.

## Matriz de aceitação
| Área | Evidência obrigatória |
|---|---|
| Landing e SEO | Rotas públicas, sitemap, consentimento, navegação mobile |
| Study | Planejamento, progresso, revisão, PDF, backup e restauração em navegador |
| Vault | Titularidade, sincronização, lixeira privada, recuperação autorizada de dados legados |
| Chronos | CRUD, conflitos, agenda e isolamento |
| Projects | CRUD, tarefas, arquivos e isolamento |
| Athena | Conversa, ações autorizadas, contexto, falhas e integração |
| Studio | Fluxo criar, editar, salvar, reabrir e exportar em cada editor |
| Music | Importação, reprodução, persistência e permissões |
| Knowledge e Graph | Proveniência, acesso, revogação e relações |
| Research, Codex e Opportunities | Fluxos reais, fontes e estados de erro |
| People, Labs, Forge, Activity, Trash, Technical Archive, LigaHub | Auditoria funcional, persistência e permissões; dependências indisponíveis explicitadas |
| Comercial | Oferta verificável, preço aprovado, contratação, cancelamento, suporte e privacidade |

## Bloqueadores
- Consolidar diferenças entre main, commercial-landing e study-experience sem perder alterações.
- Remover armazenamento compartilhado de dados privados; testar duas contas, logout, troca de sessão e concorrência.
- Recuperar dados legados somente com titularidade comprovada; preservar originais e tombstones.
- Integrar lixeira privada ao Vault; não reativar exclusão insegura.
- Auditar todos os consumidores de /api/vault/sync e cancelar respostas obsoletas.
- Confirmar configuração de deploy automático no painel Vercel e demais branches.
- Executar certificação consolidada e testes de navegador de todos os fluxos essenciais, com evidências por commit.
- Validar serviços externos em ambiente isolado, sem credenciais ou dados de produção.

## Publicação
Aprovação explícita do proprietário, commit candidato identificado, backup verificado, plano de rollback, variáveis de produção revisadas, nenhuma falha crítica conhecida. Executar um deploy de produção planejado; verificar saúde e fluxos essenciais após publicação. Se falhar, interromper lançamento e restaurar versão anterior. Não confundir testes simulados com validação de serviços reais.
