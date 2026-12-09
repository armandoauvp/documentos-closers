# Divergências e pendências entre documentos

Conflitos encontrados ao centralizar os documentos. **Nada aqui foi corrigido:** os documentos gerados mantêm o texto original.
Depois da decisão, ajuste a `fonte/` (ou o template), rode o build e mova o item para "Resolvidas".

## Para decidir

| # | Assunto | Onde | O que diverge |
|---|---|---|---|
| 1 | Mínimo da Consultoria | Lâminas × Onboarding | As lâminas dizem "Exclusivo para patrimônios a partir de R$ 300 mil". O onboarding oferece 3 planos ("Se Vira Aí", "Me Diz O Que Fazer", "Resolve Aí") sem citar mínimo. O mínimo vale só para o "Resolve Aí"? |
| 2 | Ranking BTG em Seguros | Lâmina Seguros | Diz "1º lugar no ranking do BTG Pactual", sem período e no contexto de seguros. Nas outras lâminas o ranking é da consultoria ("Top 1 … por dois anos consecutivos"). Pode dar a entender que o ranking é de seguros. |
| 3 | Ecossistema incompleto | Onboarding (Bloco 3) | A órbita do ecossistema mostra 5 serviços (sem **Corporate**). As lâminas têm 6. |
| 4 | Corretagem | Lâmina Consultoria × Onboarding | O onboarding promete "Corretagem zero" / "Operações sem cobrança de corretagem" (renda variável, conta nacional). A lâmina fala em "Taxas diferenciadas em … Renda Variável". Vale alinhar a mensagem. |
| 5 | Avisos legais com duas redações | Lâminas (visão geral × lâmina do produto) | Câmbio, Wealth, Corporate e Seguros têm um aviso curto na visão geral e outro completo na lâmina. Ficaram como `aviso_resumo` e `aviso` na fonte. Confirmar com o jurídico se as duas redações estão aprovadas. |
| 6 | Dados de mercado sem data | Lâmina Crédito | Cheque especial 7,96% a.m. e empréstimo pessoal acima de 6% a.m. não têm fonte nem data. Definir a referência (ex.: Bacen, mês/ano) e de quanto em quanto tempo atualizar. |
| 7 | Textos a confirmar | Onboarding (Bloco 2) | 5 descrições das ferramentas ainda estão marcadas como "a preencher" (sublinhado laranja, `class="todo"`). |
| 8 | Imagens externas | Onboarding | Várias imagens vêm de sites de terceiros (remessaonline.com.br, pexels.com, eriadesign.github.io). Se saírem do ar, a apresentação fica sem imagem. Vale trazer para `assets/`. |
| 9 | Nomes das ferramentas | Guia da Escola × Onboarding | O guia cita "Plataforma PIAR" e "Orçamento Doméstico". O onboarding fala em "Minhas Finanças" e "Analítica". São as mesmas ferramentas com nomes novos ou produtos diferentes? |
| 10 | Ecossistema do guia | Guia da Escola × Lâminas | O guia inclui ETFs AUVP e a conta com cartão (Banking) e não cita **Corporate**. As lâminas têm Corporate e não falam de ETFs. Definir a lista oficial do ecossistema. |
| 11 | Tamanho da comunidade | Guia da Escola | O guia diz "40 mil investidores" na comunidade e "+55 mil investidores formados" em outro trecho. Os dois números podem coexistir, mas convém confirmar se estão atualizados. |
| 12 | Crédito: bancos ou instituições | Guia da Escola × Lâminas | O guia diz "mais de 20 bancos"; as lâminas, "mais de 20 instituições". A fonte guarda só o número (`credito.instituicoes`). Escolher o termo. |
| 13 | UTMs no guia | Guia da Escola | O PDF original não tinha UTMs. A versão gerada usa `utm_source=guia_escola`. Confirmar com marketing se o nome está bom antes de distribuir. |

## Resolvidas

| # | Assunto | Como |
|---|---|---|
| — | Links das lâminas com `&` e `&amp;` misturados | O build monta todos os links a partir da fonte, já com as UTMs do documento. |
| — | QR Codes podiam apontar para link diferente do botão | O build gera o QR a partir do mesmo link do botão. |
