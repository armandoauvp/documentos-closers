# Divergências e pendências entre documentos

Conflitos encontrados ao centralizar os documentos. **Nada aqui foi corrigido:** os documentos gerados mantêm o texto original.
Depois da decisão, ajuste a `fonte/` (ou o template), rode o build e mova o item para "Resolvidas".

## Para decidir

| # | Assunto | Onde | O que diverge |
|---|---|---|---|
| 14 | Quantidade de aulas | Central (solucoes.ts) × fonte | O repositório central diz "+120 aulas". A fonte (`escola.aulas_total`) e os documentos dizem 100. Qual é o número atual? |
| 15 | Plantão ao vivo | Central (solucoes.ts) × Guia da Escola | O central fala em plantão "durante 2 meses, toda segunda-feira, às 19h". O guia descreve uma live semanal, sem prazo. O plantão é só nos 2 primeiros meses? |

## Resolvidas

| # | Assunto | Como |
|---|---|---|
| 1 | Mínimo da Consultoria | Vale só para o plano Resolve Aí: `consultoria.planos.resolve_ai.patrimonio_minimo`, usado nas lâminas e no onboarding. |
| 2 | Ranking BTG em Seguros | Mantido na lâmina de Seguros, como está. |
| 3 | Ecossistema incompleto | Corporate e ETFs entraram na órbita do onboarding. |
| 4 | Corretagem | Mantidas as duas mensagens, como estão. |
| 5 | Avisos legais com duas redações | Mantidas as duas redações (`aviso_resumo` e `aviso`). |
| 6 | Dados de mercado sem data | Mantido como está. |
| 7 | Textos a confirmar | Descrições das ferramentas preenchidas com os textos do repositório central; Minhas Finanças manteve o texto atual. |
| 8 | Imagens externas | Mantidas como estão. |
| 9 | Nomes das ferramentas | São produtos diferentes: PIAR e Orçamento Doméstico não são Minhas Finanças e Analítica. |
| 10 | Ecossistema do guia | Corporate e ETFs são produtos. Corporate entrou no guia; ETFs ganharam card na visão geral e lâmina própria. |
| 11 | Tamanho da comunidade | Os dois números estão certos. |
| 12 | Crédito: bancos ou instituições | Fica "instituições", como nas lâminas. O guia foi ajustado. |
| 13 | UTMs no guia | `utm_source=guia_escola` aprovado. |
| — | Links das lâminas com `&` e `&amp;` misturados | O build monta todos os links a partir da fonte, já com as UTMs do documento. |
| — | QR Codes podiam apontar para link diferente do botão | O build gera o QR a partir do mesmo link do botão. |
