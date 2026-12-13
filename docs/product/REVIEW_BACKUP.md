# Athena Review — Backup e restauração

## Manual do estudante
Em /study, abra Athena Review e Backup acadêmico. Use Baixar backup completo (.json) para guardar cartões, fontes, estágios, datas de revisão e avaliações. O arquivo não é criptografado: mantenha-o privado. CSV é uma exportação de conteúdo filtrado, não um backup restaurável.

Para recuperar um JSON, selecione o arquivo, confira os novos cartões, identificadores coincidentes e total previsto. Confirme somente se desejar mesclar. Cartões atuais têm precedência; não há substituição automática. O histórico mantém até 5.000 avaliações mais recentes. Cancelar a prévia não altera dados.

## Contrato técnico
Formato varynth-review, versão 1, exportedAt, cards, events. Limites: 15 MB na interface, 1.000 cartões e 5.000 eventos. O parser valida campos e descarta propriedades desconhecidas. A mesclagem compara IDs dos cartões e multiplicidades de eventos por disciplina, avaliação e timestamp. Não detecta equivalência semântica.

A confirmação verifica novamente a sessão e compara o estado persistido com a interface. A gravação usa duas chaves localStorage e tenta reverter cartões se a gravação do histórico falhar. Não há atomicidade garantida nem proteção integral contra concorrência entre abas. Falhas de reversão exigem conferência manual. O armazenamento é local, não sincronizado com servidor. A validação não autentica a origem do arquivo.

## Certificação e publicação
Testes: review-backup.test.ts, review-export.test.ts e study-backup.spec.ts. A execução Study validation inclui esses arquivos. Aprovação depende de resultados reais, não apenas da existência dos testes. Ainda são necessários testes de recuperação em coleção vazia, falha de armazenamento, troca de conta e concorrência. Não publicar como solução multiusuário segura antes dos gates de isolamento definidos em ACCOUNT_ISOLATION.md.
