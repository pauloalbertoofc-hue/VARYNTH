# Validação da primeira entrega comercial
Branch: product/commercial-landing.
## Revisão estática
Os cinco links de módulos da landing correspondem ao registro src/lib/modules.ts. A rota pública do cronograma e os endpoints SEO estão explicitamente liberados no proxy. Nenhuma alteração nas permissões das rotas internas.
## Verificação antes de merge
- npm ci
- npx tsx src/lib/study/weekly-plan.test.ts
- npm run docs:check
- npm run build
- Validar em preview sem sessão: /, /download, /cronograma-de-estudos, /robots.txt, /sitemap.xml.
- Confirmar redirecionamento de /dashboard e módulos quando autenticação estiver habilitada.
- Testar geração, edição, exportação TXT, navegação por teclado e mobile.
- Confirmar URLs canônicas e ausência de sitemap/robots duplicados em public/.
- Verificar regressões de instalação Android/PWA e login.
- Não publicar até aprovação dos testes.
## Após publicação
Submeter sitemap no Search Console e Bing Webmaster Tools. Medir visitas, geração de planos, cliques para plataforma e retorno D7/D30. Não coletar nomes de disciplinas nem horários para analytics. Validar intenção de pagamento com dez potenciais clientes.
## Estado
Revisão estática parcial concluída; compilação, execução de testes e preview pendentes.
