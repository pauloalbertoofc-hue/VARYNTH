# VARYNTH — métricas comerciais

Configure uma propriedade GA4 exclusiva e NEXT_PUBLIC_VARYNTH_GA_ID na Vercel. Sem ID válido, não há carregamento do GA4. Desative medição otimizada e recursos publicitários na propriedade antes do lançamento; revise política de privacidade e retenção.

Eventos: study_view (visualização após consentimento), study_generated, study_export_clicked (clique, não confirmação de download), platform_clicked. Contagens de eventos não equivalem a usuários únicos. Não enviar disciplinas, horários ou conteúdo.

Validação em preview com ID de teste: sem consentimento e após recusa, nenhuma solicitação GA; após aceite, conferir eventos no DebugView/rede; revogar e recarregar, conferir ausência de novas solicitações e cookies acessíveis. Verificar também navegação SPA e domínios de cookies. Não considerar limpeza local garantia de remoção de dados já coletados. Não ativar produção antes da revisão.
