# Base de conhecimento dos closers AUVP

Gerada automaticamente em 2026-12-14 a partir do repositório documentos-closers (fonte/, jornada.yml, documentos/).
Os fatos abaixo são a versão oficial e mais recente. Se algo aqui contradiz um documento antigo, vale o que está aqui.

## 1. Fatos oficiais (fonte única)

Cada linha é `chave` = valor. A chave diz de onde o fato vem (`credito.garantia_imovel.taxa_media` = arquivo `fonte/produtos/credito.yml`).

### AUVP Banking (`fonte/produtos/banking.yml`)

- `banking.nome` = AUVP Banking
- `banking.pagina.url` = https://www.auvp.com.br/#ecosys-highlight
- `banking.pagina.texto` = auvp.com.br
- `banking.cartoes` = Platinum, Black, Ultrablue, World Legend

### AUVP Câmbio (`fonte/produtos/cambio.yml`)

- `cambio.nome` = AUVP Câmbio
- `cambio.pagina.url` = https://auvpcapital.com.br/cambio
- `cambio.pagina.texto` = /cambio
- `cambio.cta.url` = https://auvpcapital.com.br/cambio/
- `cambio.cta.texto` = auvpcapital.com.br/cambio
- `cambio.minimo_pessoa_fisica` = USD 5 mil
- `cambio.aviso_resumo` = Valores de câmbio em simulação não representam oferta final.
- `cambio.aviso` = Valores de simulação não representam oferta final. Taxas sujeitas a variação. Documentação exigida conforme a finalidade da operação.

### AUVP Consultoria (`fonte/produtos/consultoria.yml`)

- `consultoria.nome` = AUVP Consultoria
- `consultoria.cta.url` = https://form.auvp.com.br/to/nrLyZhc6
- `consultoria.saiba_mais.url` = https://auvpcapital.com.br/
- `consultoria.cartoes` = Mastercard Platinum, Black, Ultrablue e World Legend
- `consultoria.abertura_conta.url` = https://auvpcapital.com.br/abertura-conta-pf/
- `consultoria.pagina_planos.url` = https://auvpcapital.com.br/planos/
- `consultoria.kinvo` = Kinvo Premium por até 12 meses
- `consultoria.planos.se_vira_ai.nome` = Se Vira Aí
- `consultoria.planos.se_vira_ai.tipo` = Autoatendimento
- `consultoria.planos.se_vira_ai.taxa_mensal_min` = 0,025%
- `consultoria.planos.se_vira_ai.taxa_mensal_max` = 0,033%
- `consultoria.planos.se_vira_ai.taxa_anual` = 0,3% a 0,4% a.a.
- `consultoria.planos.me_diz_o_que_fazer.nome` = Me Diz O Que Fazer
- `consultoria.planos.me_diz_o_que_fazer.tipo` = Básico
- `consultoria.planos.me_diz_o_que_fazer.taxa_mensal` = 0,075%
- `consultoria.planos.me_diz_o_que_fazer.taxa_anual` = 0,9% a.a.
- `consultoria.planos.resolve_ai.nome` = Resolve Aí
- `consultoria.planos.resolve_ai.tipo` = Consultoria completa
- `consultoria.planos.resolve_ai.taxa` = Definida conforme o patrimônio orientado
- `consultoria.planos.resolve_ai.patrimonio_minimo` = R$ 300 mil

### AUVP Corporate (`fonte/produtos/corporate.yml`)

- `corporate.nome` = AUVP Corporate
- `corporate.pagina.url` = https://auvpcapital.com.br/corporate/
- `corporate.pagina.texto` = /corporate
- `corporate.cta.url` = https://form.auvp.com.br/to/qpkfCFJQ
- `corporate.aviso_resumo` = A AUVP é correspondente bancário do BTG Pactual, responsável pelos produtos e serviços financeiros da AUVP Corporate.
- `corporate.aviso` = A AUVP é correspondente bancário do BTG Pactual, responsável pelos produtos e serviços financeiros apresentados.

### AUVP Crédito (`fonte/produtos/credito.yml`)

- `credito.nome` = AUVP Crédito
- `credito.pagina.url` = https://auvpcapital.com.br/credito
- `credito.pagina.texto` = /credito
- `credito.cta.url` = https://simularcredito.auvpcapital.com.br/
- `credito.cta.texto` = simularcredito.auvpcapital.com.br
- `credito.instituicoes` = 20
- `credito.garantia_imovel.taxa_minima_ipca` = 1,19%
- `credito.garantia_imovel.taxa_prefixada` = 1,49%
- `credito.garantia_imovel.taxa_media` = 1,3%
- `credito.garantia_imovel.prazo_maximo_meses` = 240
- `credito.garantia_imovel.vezes_mais_barato` = 5x
- `credito.comparativo.cheque_especial` = 7,96%
- `credito.comparativo.cheque_especial_aproximado` = 8%
- `credito.comparativo.emprestimo_pessoal` = 6%
- `credito.aviso` = A AUVP não concede crédito diretamente; atua como intermediária junto a instituições financeiras, e as operações estão sujeitas à aprovação de cada instituição.

### AUVP Capital (`fonte/empresa.yml`)

- `empresa.nome` = AUVP Capital
- `empresa.site.url` = https://auvpcapital.com.br/
- `empresa.site.texto` = auvpcapital.com.br
- `empresa.ranking_btg.periodo` = dois anos consecutivos
- `empresa.ranking_btg.periodo_curto` = 2º ano seguido
- `empresa.cnpj.consultoria` = 49.479.036/0001-99
- `empresa.cnpj.corretora_seguros` = 61.277.277/0001-50
- `empresa.razao_social.consultoria` = AUVP Consultoria Financeira de Investimentos Ltda
- `empresa.razao_social.corretora_seguros` = AUVP Corretora de Seguros
- `empresa.regulacao_consultoria` = Resolução CVM nº 19/2021

### escola (`fonte/escola.yml`)

- `escola.duracao` = 1 ano
- `escola.live_semanal.dia` = segunda-feira
- `escola.live_semanal.horario` = 19h
- `escola.live_semanal.periodo` = 2 primeiros meses
- `escola.links.minha_auvp` = https://minha.auvp.com.br/
- `escola.links.aulas` = https://www.aulasauvp.com.br/start
- `escola.links.comunidade` = https://comunidade.auvp.com.br/
- `escola.links.minhas_financas` = https://financas.auvp.com.br/dashboard/home
- `escola.links.diagrama_cerrado` = https://ferramentas.auvp.com.br/home
- `escola.links.analitica` = https://analitica.auvp.com.br/
- `escola.links.apresente_se` = https://comunidade.auvp.com.br/topic/8-apresente-se/
- `escola.links.modulos_avancados` = https://www.auvp.com.br/#modulos-avancados
- `escola.links.metodologia` = https://www.auvp.com.br/#auvp-methodology-section
- `escola.links.lives.url` = https://comunidade.auvp.com.br/lives/
- `escola.links.lives.texto` = comunidade.auvp.com.br
- `escola.site.url` = https://www.auvp.com.br/
- `escola.site.texto` = auvp.com.br
- `escola.formulario_vendas.url` = https://form.auvp.com.br/to/DSo4JgH8
- `escola.whatsapp_vendas.url` = https://wa.me/556234139882?text=Conferi%20a%20apresenta%C3%A7%C3%A3o%20da%20AUVP%20Escola%20e%20quero%20saber%20como%20fazer%20parte%21
- `escola.whatsapp_vendas.sem_utm` = True
- `escola.numeros.clientes_ativos` = +60 mil
- `escola.numeros.investidores_formados` = +55 mil
- `escola.numeros.contas_abertas` = +100 mil
- `escola.numeros.comunidade` = 40 mil
- `escola.aulas_total` = 120
- `escola.modulos.preparando_seu_cerebro.aulas` = 9
- `escola.modulos.preparando_seu_cerebro.extras` = 2
- `escola.modulos.organize_seus_gastos.aulas` = 6
- `escola.modulos.organize_seus_gastos.extras` = 0
- `escola.modulos.renda_fixa.aulas` = 18
- `escola.modulos.renda_fixa.extras` = 2
- `escola.modulos.renda_variavel.aulas` = 26
- `escola.modulos.renda_variavel.extras` = 2
- `escola.modulos.reserva_de_valor.aulas` = 7
- `escola.modulos.reserva_de_valor.extras` = 1
- `escola.modulos.investindo_no_exterior.aulas` = 12
- `escola.modulos.investindo_no_exterior.extras` = 0
- `escola.modulos.o_comeco.aulas` = 4
- `escola.modulos.o_comeco.extras` = 0
- `escola.modulos_avancados.analise_de_setores` = 13
- `escola.modulos_avancados.geopolitica` = 16
- `escola.modulos_avancados.indicadores` = 22
- `escola.modulos_avancados.imposto_de_renda` = 12
- `escola.ferramentas.piar` = Plataforma PIAR
- `escola.ferramentas.diagrama_cerrado` = Diagrama do Cerrado
- `escola.ferramentas.orcamento` = Orçamento Doméstico
- `escola.ferramentas.analitica` = AUVP Analítica

### ETFs AUVP (`fonte/produtos/etfs.yml`)

- `etfs.nome` = ETFs AUVP
- `etfs.tickers` = AUVP11, AUPO11, AREA11 e ABTC11
- `etfs.taxas_faixa` = 0,15% a 0,49% ao ano
- `etfs.site.url` = https://www.auvpetfs.com.br/
- `etfs.site.texto` = auvpetfs.com.br
- `etfs.fundos.auvp11.ticker` = AUVP11
- `etfs.fundos.auvp11.categoria` = Ações por fundamentos
- `etfs.fundos.auvp11.taxa` = 0,49% a.a.
- `etfs.fundos.auvp11.indice` = Índice Teva Ações Fundamentos (IAFD)
- `etfs.fundos.auvp11.resumo` = O primeiro ETF brasileiro 100% fundamentalista, inspirado na metodologia do Diagrama do Cerrado.
- `etfs.fundos.aupo11.ticker` = AUPO11
- `etfs.fundos.aupo11.categoria` = Renda fixa com liquidez
- `etfs.fundos.aupo11.taxa` = 0,15% a.a.
- `etfs.fundos.aupo11.indice` = Índice Teva ITBR Liquidez
- `etfs.fundos.aupo11.resumo` = Mais liquidez do que as caixinhas de bancos, com carteira de títulos do Tesouro indexados à Selic.
- `etfs.fundos.area11.ticker` = AREA11
- `etfs.fundos.area11.categoria` = Renda mensal atrelada ao IPCA
- `etfs.fundos.area11.taxa` = 0,30% a.a.
- `etfs.fundos.area11.indice` = Índice Teva ITBR IPCA Rendimento
- `etfs.fundos.area11.resumo` = O primeiro ETF de títulos públicos com pagamento de rendimentos mensais aos cotistas.
- `etfs.fundos.abtc11.ticker` = ABTC11
- `etfs.fundos.abtc11.categoria` = Bitcoin e renda fixa
- `etfs.fundos.abtc11.taxa` = 0,39% a.a.
- `etfs.fundos.abtc11.indice` = Índice Teva Bitcoin Fear Arbitrage
- `etfs.fundos.abtc11.resumo` = Combina Bitcoin e renda fixa e ajusta a alocação conforme o medo ou a ganância do mercado de criptoativos.
- `etfs.aviso_transparencia_site` = A AUVP recebe remuneração relacionada a todos os ETFs deste site.
- `etfs.aviso_transparencia_pdf` = A AUVP recebe remuneração relacionada a todos os ETFs deste PDF.
- `etfs.aviso_resumo` = ETFs são fundos de índice negociados em bolsa e estão sujeitos a riscos, inclusive de mercado. Rentabilidade passada não representa garantia de rentabilidade futura.
- `etfs.aviso` = Este material tem caráter exclusivamente informativo e não constitui oferta, recomendação ou solicitação de compra ou venda de qualquer ativo. ETFs são fundos de índice negociados em bolsa e estão sujeitos a riscos, inclusive de mercado. Rentabilidade passada não representa garantia de rentabilidade futura. Antes de investir, leia o regulamento e os documentos oficiais de cada fundo, disponíveis nas páginas dos ETFs no site do BTG Pactual.

### AUVP Seguros (`fonte/produtos/seguros.yml`)

- `seguros.nome` = AUVP Seguros
- `seguros.pagina.url` = https://auvpcapital.com.br/seguros/
- `seguros.pagina.texto` = /seguros
- `seguros.cta.url` = https://form.auvp.com.br/seguros
- `seguros.aviso` = As coberturas, os valores e as condições variam conforme a seguradora e a apólice contratada.

### AUVP Wealth (`fonte/produtos/wealth.yml`)

- `wealth.nome` = AUVP Wealth
- `wealth.pagina.url` = https://auvpcapital.com.br/wealth
- `wealth.pagina.texto` = /wealth
- `wealth.cta.url` = https://form.auvp.com.br/to/eDvFy404
- `wealth.aviso_resumo` = Nenhuma estrutura patrimonial garante isenção de tributos.
- `wealth.aviso` = Nenhuma estrutura garante isenção de tributos. As soluções seguem a legislação brasileira e internacional e são desenhadas com suporte jurídico, contábil e regulatório.

## 2. Jornada do cliente

### Etapa 1: Primeiro contato (AUVP Escola, AUVP Capital & Banking)
- Objetivo: Fazer contato com o lead e marcar o diagnóstico.
- Entrada: Lead chega (formulário, indicação, evento, aluno da Escola).
- Saída: Diagnóstico agendado ou lead descartado.
- Ainda sem material: Roteiro de abordagem, Modelos de mensagem

### Etapa 2: Diagnóstico (AUVP Escola, AUVP Capital & Banking)
- Objetivo: Entender perfil, patrimônio e objetivos, e definir qual produto faz sentido.
- Entrada: Diagnóstico agendado.
- Saída: Produto(s) indicado(s) e elegibilidade confirmada.
- Ainda sem material: Roteiro de diagnóstico, Checklist de qualificação

### Etapa 3: Apresentação (AUVP Escola, AUVP Capital & Banking)
- Objetivo: Mostrar a solução indicada, com números e próximos passos.
- Entrada: Produto definido no diagnóstico.
- Saída: Lead com interesse e proposta solicitada.
- Documentos: Apresentação de vendas da AUVP Escola; Guia completo da AUVP Escola (WhatsApp); Guia completo da AUVP Escola (formulário); Lâminas de produto AUVP Capital
- Como usar: Escola: envie o Guia completo. Capital: envie só a lâmina do produto indicado, ou a visão geral para quem quer o panorama.

### Etapa 4: Fechamento (AUVP Escola, AUVP Capital & Banking)
- Objetivo: Tratar objeções, formalizar e concluir a contratação.
- Entrada: Proposta solicitada.
- Saída: Contrato assinado ou conta aberta.
- Ainda sem material: Proposta comercial, Banco de objeções, Passo a passo de contratação e abertura de conta

### Etapa 5: Onboarding (AUVP Escola)
- Objetivo: Dar boas-vindas e ativar o aluno nas ferramentas da Escola.
- Entrada: Matrícula confirmada.
- Saída: Aluno acessou a Minha AUVP, viu o módulo de boas-vindas e sabe da live inaugural.
- Documentos: Apresentação de onboarding da AUVP Escola
- Como usar: A apresentação de onboarding é usada ao vivo, na chamada de boas-vindas. O Bloco 3 já apresenta a AUVP Capital.

### Etapa 6: Relacionamento (AUVP Escola, AUVP Capital & Banking)
- Objetivo: Acompanhar o cliente e oferecer as outras soluções do ecossistema.
- Entrada: Cliente ativo.
- Saída: Novo produto contratado (cross-sell) ou renovação (AUVP Sempre).
- Documentos: Lâminas de produto AUVP Capital
- Ainda sem material: Material de renovação AUVP Sempre

## 3. Pontos em aberto (não afirme ao cliente sem confirmar com a liderança)

# Divergências e pendências entre documentos

Conflitos encontrados ao centralizar os documentos. **Nada aqui foi corrigido:** os documentos gerados mantêm o texto original.
Depois da decisão, ajuste a `fonte/` (ou o template), rode o build e mova o item para "Resolvidas".

## Para decidir

Nada pendente.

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
| 14 | Quantidade de aulas | São 120 aulas (`escola.aulas_total`). |
| 15 | Plantão ao vivo | Só nos 2 primeiros meses (`escola.live_semanal.periodo`), no guia e no onboarding. |
| — | Links das lâminas com `&` e `&amp;` misturados | O build monta todos os links a partir da fonte, já com as UTMs do documento. |
| — | QR Codes podiam apontar para link diferente do botão | O build gera o QR a partir do mesmo link do botão. |

## 4. Texto completo dos documentos

Use para responder com as mesmas palavras dos materiais oficiais.

### Apresentação de vendas da AUVP Escola
Público: lead em reunião com o closer. Etapas: 3-apresentacao.

Página externa, aberta pelo closer: https://site-vendas-auvp.vercel.app/#/t1

### Guia completo da AUVP Escola (WhatsApp)
Público: lead interessado na AUVP Escola, enviado pelo closer. Etapas: 3-apresentacao.

```text
Guia completo · AUVP Escola 
 GUIA COMPLETO 
 Foco no fundamental e na construção de patrimônio no longo prazo. 
 Tudo o que você precisa saber sobre a AUVP Escola e o ecossistema que passará a integrar.
 auvp.com.br 
 O que você vai encontrar neste guia 
 01 Ecossistema AUVP
 As soluções da AUVP para cada etapa da sua vida financeira.
 PÁG. 03 → 
 02 Quem somos
 A AUVP em números, como a Escola funciona e para quem ela é.
 PÁG. 04 → 
 03 Cronograma de conteúdo
 Os sete módulos do treinamento principal, aula por aula.
 PÁG. 05 → 
 04 Além da grade
 Os módulos avançados e como são as aulas por dentro.
 PÁG. 06 → 
 05 Ferramentas e materiais
 Ferramentas exclusivas, material de estudo e a comunidade.
 PÁG. 07 → 
 06 Por que a AUVP Escola
 As vantagens de fazer parte da AUVP.
 PÁG. 08 → 
 07 AUVP Capital & Banking
 Conta de investimentos, conta banking e os cartões AUVP.
 PÁG. 09 → 
 08 Bem-vindo à AUVP
 O próximo passo para construir sua liberdade financeira.
 PÁG. 10 → 
 02 
 Pensou em dinheiro, pensou na AUVP. 
 Muito além de um treinamento: a AUVP atua em duas frentes que se completam. Na AUVP Escola você aprende a investir; na AUVP Capital & Banking , cuidamos da sua vida financeira.
 AUVP Escola
 VOCÊ ESTÁ AQUI 
 Nosso treinamento completo para ir do zero à liberdade financeira.
 Mais de 120 aulas para assistir no seu ritmo, com material de apoio, ferramentas e gente para tirar dúvida do lado.
 auvp.com.br ↗ 
 Junto com a Escola, você também tem 
 Módulos Avançados
 Análise de Setores, Geopolítica, Indicadores e Aulas Técnicas.
 auvp.com.br ↗ 
 Módulo Internacional
 Renda fixa internacional, stocks, REITs e Private Equity.
 auvp.com.br ↗ 
 Ferramentas
 Ferramentas próprias para seus estudos e a gestão da carteira.
 auvp.com.br ↗ 
 Atualização de Mercado
 Ao vivo com Raul Sena, toda segunda-feira, às 19h, nos 2 primeiros meses.
 comunidade.auvp.com.br ↗ 
 E QUANDO VOCÊ QUISER IR ALÉM DO APRENDIZADO 
 AUVP Capital & Banking
 Investimentos 
 Consultoria
 Nº 1 no ranking do BTG Pactual,
2º ano seguido.
 auvpcapital.com.br ↗ 
 Wealth
 Blindagem patrimonial, governança e sucessão.
 /wealth ↗ 
 ETFs próprios
 AUVP11, AUPO11, AREA11 e ABTC11.
 auvpetfs.com.br ↗ 
 Banking 
 Conta com cartão próprio
 Conta, cartão e atendimento 100% AUVP.*
 auvp.com.br ↗ 
 Crédito
 Mais de 20 instituições, sem liquidar investimentos.
 /credito ↗ 
 Câmbio
 Envie, receba ou invista no exterior.
 /cambio ↗ 
 Seguros
 Cotação justa, sem viés de interesse.
 /seguros ↗ 
 Corporate
 Conta PJ para a sua empresa.
 /corporate ↗ 
 Aviso de transparência: A AUVP recebe remuneração relacionada a todos os ETFs deste site. A AUVP recebe remuneração relacionada a todos os ETFs deste PDF. · * Sujeito a análise de crédito. 03 
 Mais do que um treinamento, somos uma comunidade. 
 Nascemos da educação financeira e hoje acompanhamos você em cada momento da sua relação com o dinheiro.
 +60 mil clientes ativos 
 +55 mil investidores formados 
 nº 1 Consultoria no ranking BTG Pactual,
2º ano seguido 
 +100 mil contas abertas 
 O que é a AUVP Escola e como funciona
 A formação completa para você sair do zero e chegar à autonomia: domine o mundo dos investimentos, com material, ferramentas e uma comunidade para tirar dúvidas e partilhar conhecimento.
 +120 aulas Aulas gravadas para assistir quando e onde quiser, no seu próprio ritmo.
 1 ano de acesso Ao curso e às ferramentas, com plantão ao vivo com o Raul Sena nos 2 primeiros meses.
 40 mil investidores Conecte-se a uma rede de pessoas para tirar dúvidas, partilhar conhecimento e não investir sozinho.
 Para quem é a AUVP?
 É para quem entende que o caminho para a liberdade financeira está na disciplina e no conhecimento sólido, e não em atalhos.
 01 Conhecimento do zero
 Você nunca investiu e precisa de uma base que vá do fundamental ao avançado.
 02 Aperfeiçoamento
 Você já investe, mas quer estruturar melhor a carteira, otimizar a rentabilidade e expandir para o mercado internacional.
 03 Viver de renda
 Você tem o objetivo claro de viver dos seus investimentos e busca o planejamento e a estratégia para construir esse futuro.
 04 
 Cronograma de conteúdo
 Treinamento principal com sete módulos que vão da mentalidade financeira às estratégias no exterior.
 MÓDULO AULAS 
 01 Preparando seu cérebro
 Mude sua perspectiva sobre dinheiro: crenças, juros compostos, liberdade financeira e a disciplina necessária para atingir metas.
 9 aulas + 2 extras 
 02 Organize seus gastos
 Monte um orçamento, identifique gargalos e entenda a verdade sobre financiamentos, consórcios e previdência privada.
 6 aulas 
 03 Renda Fixa
 Tesouro Direto, CDBs, debêntures e LCIs/LCAs, com conceitos como marcação a mercado, contrafluxo e juros semestrais.
 18 aulas + 2 extras 
 04 Renda Variável
 Os pilares da renda variável: filosofias de investimento, dividendos, ETFs, fundos imobiliários (FIIs) e ações.
 26 aulas + 2 extras 
 05 Reserva de valor
 Conceito e aplicação da reserva de valor, com estratégias de investimento em ouro e Bitcoin.
 7 aulas + 1 extra 
 06 Investindo no exterior
 O guia para investir nos EUA: corretoras, ETFs, REITs, ações e renda fixa internacional.
 12 aulas 
 07 O começo
 Finalize seu ciclo de aprendizagem e inicie de fato sua jornada no mundo dos investimentos com aulas práticas sobre como montar e gerenciar a sua carteira de investimentos.
 4 aulas 
 Observação: a quantidade de aulas e módulos passa por ajustes regulares, porque a AUVP produz e libera continuamente novos conteúdos aos membros, preservando a qualidade e a evolução constante do treinamento.
 05 
 Módulos avançados para ir além
 Depois do treinamento principal, o caminho é seu: se quiser aprofundar algum tema, os módulos extras estão à sua disposição.
 13 AULAS Análise de Setores
 Os pontos mais importantes para entender cada setor da economia: como funciona o ciclo de crescimento das empresas em diferentes áreas e quais indicadores realmente importam.
 16 AULAS · CHINA, EUA E ÍNDIA Geopolítica
 Como decisões políticas, guerras, medidas econômicas e relações internacionais afetam os investimentos, para antecipar movimentos do mercado e proteger a carteira.
 22 AULAS Indicadores e Aulas Técnicas
 A saúde financeira das empresas: como interpretar DRE, balanços, fluxo de caixa e estrutura de capital, relembrando todos os indicadores.
 INTERNACIONAL AUVP Internacional
 Renda fixa internacional, stocks, REITs e Private Equity, e como o ciclo econômico afeta os investimentos, ampliando suas oportunidades no mercado global.
 12 AULAS Imposto de Renda
 A declaração descomplicada: como declarar seus investimentos e pagar os tributos corretamente.
 Como são as aulas por dentro
 Exemplos práticos. O conteúdo sai da teoria e vai para situações reais do dia a dia de quem investe.
 Material visual. Verdadeiro apoio visual que torna cada conceito mais fácil de acompanhar e compreender.
 Didática e clareza. Do básico ao avançado, sem jargão desnecessário, com o Raul Sena conduzindo.
 AULA DA AUVP ESCOLA 
 06 
 Ferramentas exclusivas para facilitar sua vida
 Já incluídas no seu acesso, ajudam na análise e na gestão dos seus investimentos.
 Plataforma PIAR
 Compreenda e mapeie seu perfil de investidor: o sistema ajuda a montar e balancear a carteira de acordo com esse perfil.
 Diagrama do Cerrado
 Rebalanceamento de carteira para manter seus investimentos protegidos e otimizados conforme o mercado e a sua estratégia mudam.
 Orçamento Doméstico
 Controle seus gastos: um planejamento que organiza o fluxo de dinheiro da sua casa com base nas suas metas e rendimentos.
 AUVP Analítica
 Para quem analisa a fundo: dados atualizados, comparação de ativos e ferramentas exclusivas para decisões mais fundamentadas.
 Material para estudar e aprender de verdade
 E-books
 Guias completos para baixar e consultar quando quiser.
 Mapas mentais
 O resumo visual de cada aula, tudo em uma página.
 Cadernos de exercício
 Pratique o que aprendeu em cada módulo para fixar o conteúdo.
 ATUALIZAÇÃO DE MERCADO AO VIVO 
 Bateu a dúvida? Estamos sempre por aqui.
 Plantão ao vivo. Nos 2 primeiros meses, toda segunda-feira, às 19h, com o Raul Sena.
 Comunidade. Alunos e especialistas de prontidão para tirar dúvidas.
 App próprio. Aulas no celular, para estudar onde estiver.
 07 
 Vantagens de fazer parte da AUVP Escola 
 Visão completa
 Aprenda a investir com fundamentos e construa uma base para atuar no Brasil e no mundo.
 Ferramentas na mão
 Recursos que auxiliam na análise e na gestão dos seus investimentos.
 Metodologia comprovada
 Conteúdo estruturado para levar você do zero ao investidor internacional, de forma didática e prática.
 Ecossistema integrado
 Tornando-se parte da AUVP, você passa a ter acesso a um ecossistema com soluções para cada etapa da sua vida financeira.
 COMUNIDADE AUVP 
 08 
 AUVP CAPITAL & BANKING
 Entre em nosso ecossistema e abra sua conta 
 Ao fazer parte da AUVP, você tem a possibilidade de abrir uma Conta de Investimentos , para investir e gerir seus ativos no Brasil e no exterior, integrada a uma Conta Banking , para realizar operações no dia a dia, como Pix e transferências.
 Aqui você:
 Escolhe seu plano sob medida
 Modelos de contratação que vão da autonomia total, no autoatendimento, até uma consultoria personalizada, o "Resolve Aí". Sempre com zero conflito de interesses.
 Acessa benefícios exclusivos
 Isenção de taxa de corretagem, cashback em operações como renda fixa e aluguel de ações e acesso a ferramentas como o Kinvo Premium.
 Conheça os cartões AUVP:
 Cartões exclusivos que evoluem de acordo com o seu nível de investimentos.*
 Platinum 
 Black 
 Ultrablue 
 World Legend 
 Totalmente personalizáveis. Escolha entre receber cashback na fatura ou acumular pontos.
 Módulos de benefícios. Adicione vantagens que combinam com o seu estilo de vida, como viagens, segurança extra, entretenimento e acesso a fundos de investimento exclusivos.
 *Sujeito a análise de crédito. *Imagens ilustrativas.
 09 
 Vamos juntos construir sua liberdade financeira.
 QUERO FAZER PARTE DA AUVP 
 auvp.com.br
```

### Guia completo da AUVP Escola (formulário)
Público: lead interessado na AUVP Escola, quando o contato deve passar pelo formulário. Etapas: 3-apresentacao.

Mesmo texto de "Guia completo da AUVP Escola (WhatsApp)"; muda só o botão final (O mesmo guia de 10 páginas, com o botão final levando ao formulário de interesse da AUVP Escola, o mesmo da LP.).

### Lâminas de produto AUVP Capital
Público: lead em negociação, enviado pelo closer. Etapas: 3-apresentacao, 6-relacionamento.

```text
Lâminas de produto AUVP · v4 
 Soluções financeiras Consultoria Crédito Câmbio Seguros Wealth Corporate ETFs 
 Soluções financeiras AUVP
 Consultoria, crédito, câmbio, seguros, planejamento patrimonial, conta PJ e ETFs, com especialistas da AUVP acompanhando cada etapa.
 Quem somos
 A AUVP Capital reúne num só lugar as soluções que acompanham a vida financeira de pessoas e empresas. Cada produto tem um time especializado, e todos trabalham do seu lado da mesa: comparam opções no mercado, explicam cada proposta e acompanham a operação até o fim.
 Como a AUVP atua
 Você pessoa ou empresa 
 Especialista AUVP do seu lado da mesa 
 Mercado bancos e seguradoras 
 1
 Compara opções no mercado 
 2
 Explica cada proposta 
 3
 Acompanha a operação até o fim 
 Nossas soluções
 AUVP Consultoria
 Saiba mais 
 Estratégia patrimonial personalizada e sem conflito de interesses. Estratégia de longo prazo orientada por fundamentos e remuneração transparente no modelo fee-based. 
 Cashback de comissões direto na conta, conta internacional gratuita para investir no exterior e elegibilidade aos cartões AUVP Capital. 
 Plano Resolve Aí para patrimônios a partir de R$ 300 mil. 
 Top 1 no ranking do BTG Pactual por dois anos consecutivos. 
 AUVP Crédito
 Simular crédito 
 Suporte especializado para garantir as melhores taxas do mercado. Crédito com garantia de imóvel a partir de 1,19% a.m. + IPCA, com prazos de até 240 meses. 
 Capital de giro, financiamento imobiliário, construção e reforma, veículos e educação. 
 Processo digital, da simulação à assinatura. 
 AUVP Câmbio
 Saiba mais 
 Remessas internacionais com taxa transparente e suporte especializado. Conta internacional BTG em dólar ou mesa de câmbio em diversas moedas. 
 Para investir lá fora, importar, pagar cursos e serviços ou enviar dinheiro à família. 
 Atendimento para pessoa física e empresas. 
 AUVP Seguros
 Fazer cotação 
 Proteção completa para sua família e seu patrimônio. Seguro de vida, com coberturas em vida para doenças graves e invalidez. 
 Seguro de automóvel, plano de saúde e responsabilidade civil. 
 Cotação com as principais seguradoras e operadoras do mercado. 
 AUVP Wealth
 Falar com um especialista 
 Planejamento patrimonial e sucessório para proteger seu legado. Planejamento sucessório e holding patrimonial. 
 Estruturação offshore e mudança de domicílio fiscal. 
 Time de especialistas em direito tributário, societário, contabilidade e finanças. 
 AUVP Corporate
 Falar com um especialista 
 A conta PJ da AUVP com o BTG Pactual: gestão financeira completa em um só lugar. Pix ilimitado e sem custo, boletos em lote e DDA. 
 Folha de pagamento com validação prévia e controle de aprovações. 
 Integração com ERP via API ou CNAB e relatórios em tempo real. 
 AUVP11 
 AUPO11 
 AREA11 
 ABTC11 
 ETFs AUVP
 Conhecer os ETFs 
 Fundos de índice com metodologia própria, negociados na bolsa. AUVP11: O primeiro ETF brasileiro 100% fundamentalista, inspirado na metodologia do Diagrama do Cerrado. 
 AUPO11 e AREA11: renda fixa com títulos do Tesouro, com liquidez ou rendimentos mensais; ABTC11: Bitcoin e renda fixa. 
 Taxas de administração de 0,15% a 0,49% ao ano. 
 Por que a AUVP
 Especialistas dedicados a cada solução. 
 Comparação no mercado, sem ficar preso a um único banco ou seguradora. 
 Acompanhamento humano do início ao fim. 
 Parceria com o BTG Pactual. 
 A AUVP não concede crédito diretamente; atua como intermediária junto a instituições financeiras, e as operações estão sujeitas à aprovação de cada instituição.
 Valores de câmbio em simulação não representam oferta final.
 AUVP Corretora de Seguros · CNPJ 61.277.277/0001-50; coberturas e condições variam conforme a seguradora e a apólice.
 Nenhuma estrutura patrimonial garante isenção de tributos.
 A AUVP é correspondente bancário do BTG Pactual, responsável pelos produtos e serviços financeiros da AUVP Corporate.
 ETFs são fundos de índice negociados em bolsa e estão sujeitos a riscos, inclusive de mercado. Rentabilidade passada não representa garantia de rentabilidade futura. Aviso de transparência: A AUVP recebe remuneração relacionada a todos os ETFs deste site. A AUVP recebe remuneração relacionada a todos os ETFs deste PDF. 
 AUVP Consultoria Financeira de Investimentos Ltda · CNPJ 49.479.036/0001-99 · Consultoria de valores mobiliários regulada nos termos da Resolução CVM nº 19/2021.
 AUVP Capital · auvpcapital.com.br
 AUVP Consultoria
 Estratégia patrimonial sob medida, sem conflito de interesses e com um consultor dedicado ao seu lado.
 Top 1 no ranking do BTG Pactual
por dois anos consecutivos 
 COMO A AUVP ATUA 
 1
 Analisa a sua carteira com metodologia própria e independente 
 2
 Planeja uma rota sólida de longo prazo com base nos seus objetivos 
 3
 Acompanha  os resultados com um consultor dedicado, que conhece o seu histórico 
 O que é?
 É a consultoria individual da AUVP Capital, desenhada para quem já construiu patrimônio relevante e não tem tempo para cair em armadilha de bancão. Com metodologia própria e independente, diagnosticamos a sua carteira e traçamos uma rota sólida de longo prazo com base nos seus objetivos.
 Nossos pilares
 01 
 Metodologia própria e visão de longo prazo Não seguimos cartilhas de bancão nem modismos da Faria Lima. Aplicamos o método Buy and Hold com base em fundamentos sólidos. 
 02 
 Consultor individual e disponível Atendimento direto pelo WhatsApp e reuniões periódicas de alinhamento com um especialista que conhece seu histórico, seus objetivos e acompanha de perto a evolução do seu patrimônio. 
 03 
 Zero conflito de interesses Operamos no modelo fee-based, com taxa transparente calculada apenas sobre o patrimônio acompanhado conosco. 
 Benefícios de quem investe com a AUVP
 Dinheiro de volta direto no seu saldo Devolvemos a comissão de Renda Fixa e Aluguel de Ativos direto na sua conta. 
 Patrimônio global Conta internacional gratuita com acesso ao mercado americano e a criptoativos. 
 Plataforma própria Taxas diferenciadas em Renda Fixa, Renda Variável, Fundos, ETFs nacionais e internacionais e Câmbio, sem depender de gerente. 
 Cartões AUVP Capital* Elegibilidade aos cartões Mastercard Platinum, Black, Ultrablue e World Legend.
 * Sujeitos à análise de crédito e disponibilidade. 
 Para quem é?
 Plano Resolve Aí, para patrimônio a partir de 
 R$ 300 mil 
 Que buscam método, transparência radical e parceria de longo prazo.
 Não é para quem procura dica quente ou quer atalho de curto prazo. 
 Seu patrimônio cresce com consistência quando a estratégia nasce do mesmo lado da mesa que você.
 Fale com um consultor da AUVP e agende seu diagnóstico.
 Agendar diagnóstico auvpcapital.com.br 
 Aponte a câmera 
 AUVP Consultoria Financeira de Investimentos Ltda · CNPJ 49.479.036/0001-99.
 Consultoria de valores mobiliários regulada nos termos da Resolução CVM nº 19/2021.
 AUVP Capital · auvpcapital.com.br
 AUVP Crédito
 Um especialista da AUVP cuida do seu crédito do início ao fim: compara propostas em mais de 20 instituições e acompanha cada etapa até o dinheiro cair na conta.
 COMO A AUVP ATUA 
 1
 Leva o seu caso a mais de 20 instituições financeiras 
 2
 Compara e estrutura a operação mais adequada ao seu objetivo 
 3
 Acompanha cada etapa, até o dinheiro cair na conta 
 O que é?
 A AUVP Crédito existe para você não pagar mais juros do que precisa. Em vez de aceitar a primeira proposta do seu banco, você conta com um especialista que leva o seu caso para mais de 20 instituições financeiras, compara as condições e estrutura a operação mais adequada ao seu objetivo.
 Por que isso importa
 A diferença entre uma modalidade de crédito e outra é grande. O cheque especial chega perto de 8% ao mês (7,96%) e o empréstimo pessoal passa de 6%, enquanto o crédito com garantia de imóvel estruturado pela AUVP tem média de 1,3% ao mês.
 Cheque especial 
 7,96% a.m. 
 Empréstimo pessoal 
 acima de 6% a.m. 
 Garantia de imóvel com a AUVP 
 1,3% a.m., média 
 Escolher bem a modalidade e a instituição muda o custo total da dívida.
 Crédito com garantia de imóvel
 Quando você oferece um imóvel como garantia, o banco corre menos risco, e isso aparece no preço. Na prática, você acessa valores maiores, prazos mais longos e taxas bem menores.
 a partir de 1,19% ao mês + IPCA, ou 1,49% a.m. prefixada 
 até 5x mais barato que empréstimos tradicionais 
 até 240 meses de prazo 
 Para que você pode usar
 Capital de giro 
 Recursos para fortalecer e expandir sua empresa. 
 Financiamento imobiliário 
 Compra do imóvel com condições acessíveis e seguras. 
 Construção e reforma 
 Obra com segurança e prazo compatível. 
 Financiamento de veículos 
 Taxas e prazos ajustados ao seu perfil. 
 Educação e especialização 
 Investimento na formação acadêmica e profissional. 
 O que você ganha com a AUVP
 Taxas menores do que nas modalidades tradicionais. 
 Cotação em mais de 20 instituições, sem precisar negociar banco por banco. 
 Vários produtos em um só lugar. 
 Processo digital, da simulação à assinatura. 
 Atendimento individual até a liberação do crédito. 
 Independência: trabalhamos para você, não para os bancos. 
 Como funciona
 1
 2
 3
 4
 Simulação Você fala com um especialista e começa a simulação em poucos minutos. 
 Documentação Você envia seus documentos e recebe a proposta mais adequada ao seu perfil. 
 Avaliação e jurídico Profissionais especializados analisam a garantia e fazem a conferência legal. 
 Liberação Assinatura digital e valor depositado direto na sua conta. 
 O crédito certo ajuda a realizar planos. O errado vira uma conta difícil de pagar por anos.
 Fale com um especialista da AUVP e simule seu crédito.
 simularcredito.auvpcapital.com.br 
 Aponte a câmera 
 A AUVP não concede crédito diretamente; atua como intermediária junto a instituições financeiras, e as operações estão sujeitas à aprovação de cada instituição.
 AUVP Capital · auvpcapital.com.br
 AUVP Câmbio
 Envie e receba dinheiro do exterior com taxa transparente e um especialista acompanhando a operação.
 COMO A AUVP ATUA 
 1
 Mostra a taxa real no momento da operação, sem custos escondidos 
 2
 Negocia as taxas caso a caso, para PF e PJ 
 3
 Acompanha com um consultor do começo ao fim 
 O que é?
 A mesa de câmbio da AUVP Capital atende pessoas físicas e empresas em remessas para fora e do exterior para o Brasil. Você vê a taxa real no momento da operação e conta com um consultor do começo ao fim.
 Duas formas de operar
 Conta internacional BTG 
 Conta em dólar no seu nome, para manter saldo ou investir lá fora. Entre contas BTG da mesma titularidade, a liquidação é imediata.
 Conta BTG
 BRL 
 D+0 
 Conta BTG
 USD 
 Mesa de câmbio 
 Dólar, euro, libra e outras moedas, para contas próprias ou de terceiros fora do BTG. Liquidação em até 2 dias úteis, e quanto maior o prazo, melhor a taxa.
 D+0 
 D+1 
 D+2 
 prazo maior, taxa melhor 
 Para que usar?
 Investir no exterior 
 Importação de produtos para sua empresa 
 Pagar cursos e serviços 
 Enviar dinheiro à família 
 Receber do exterior 
 Manter saldo em dólar 
 Diferenciais
 Taxa real, sem custos escondidos. 
 Atendimento humano, para PF e PJ. 
 Taxas negociadas caso a caso. 
 Operações reguladas pelo Banco Central. 
 Quem pode operar?
 Pessoa física 
 a partir de USD 5 mil 
 Abaixo disso, exclusivo para alunos da AUVP Escola e clientes da consultoria.
 Empresas 
 Qualquer porte Pela mesa de câmbio.
 Em ambos os casos, é preciso ter conta de investimentos no BTG Pactual vinculada à AUVP Capital. 
 O que entra no custo
 1 Taxa de câmbio 
 + 2 IOF conforme a finalidade 
 + 3 Eventuais tarifas no exterior 
 Fale com um especialista da AUVP e faça a sua cotação.
 auvpcapital.com.br/cambio 
 Aponte a câmera 
 Valores de simulação não representam oferta final. Taxas sujeitas a variação. Documentação exigida conforme a finalidade da operação.
 AUVP Capital · auvpcapital.com.br
 AUVP Seguros
 Proteção para a sua família e para o patrimônio que você construiu.
 Seguro de vida Seguro de automóvel Plano de saúde Responsabilidade civil 
 COMO A AUVP ATUA 
 1
 Compara as opções das principais seguradoras e operadoras 
 2
 Indica a proteção que faz sentido para o seu momento 
 3
 Cuida de todas as suas proteções, com um só consultor 
 O que é?
 A corretora de seguros da AUVP compara as opções das principais seguradoras e operadoras do mercado e indica a proteção que faz sentido para o seu momento. Quem cuida dos seus seguros é o mesmo time que já cuida do patrimônio de milhares de clientes.
 Por que seguro de vida
 Se algo acontecer, a família recebe dinheiro rápido e não precisa vender bens ou mudar o padrão de vida para atravessar o período. Várias coberturas também pagam em vida, em caso de doença grave ou invalidez.
 Coberturas do seguro de vida
 Para a família 
 Morte (qualquer causa): indenização aos beneficiários. Morte acidental: valor adicional em caso de acidente. Assistência funeral e auxílio sepultamento. 
 Pagas em vida, para você 
 Doenças graves: pagamento em vida em casos como câncer, AVC e infarto. Doença terminal: antecipação do capital em vida. Invalidez permanente: por acidente ou doença. Fraturas, cirurgias e internações. 
 Para quem?
 Pais e mães que querem proteger a família 
 Autônomos e profissionais liberais 
 Empresários e suas equipes 
 Quem cuida de familiares 
 Quem está fazendo planejamento sucessório 
 Outras proteções
 Seguro de automóvel 
 Cobertura para o seu carro em caso de colisão, roubo ou danos a terceiros, com a cotação comparada entre seguradoras.
 Plano de saúde 
 Planos individuais, familiares ou para a sua empresa, escolhidos pela rede de atendimento e pelo custo que cabe na sua realidade.
 Responsabilidade civil 
 Protege o seu patrimônio quando um erro ou acidente no exercício da profissão ou da atividade da empresa causa prejuízo a outra pessoa.
 Por que a AUVP?
 1º lugar no ranking do BTG Pactual 
 Cotação com as principais seguradoras e operadoras do mercado. 
 Seguros pensados dentro da sua estratégia de patrimônio, não vendidos de forma isolada. 
 Um só consultor para todas as suas proteções. 
 Como contratar?
 1
 2
 3
 Conversa com um consultor. Cotação com seus dados básicos (idade, profissão, renda, se fuma). Escolha das coberturas e da forma de pagamento: mensal ou anual, no cartão, boleto ou Pix. 
 Fale com um consultor da AUVP e faça a sua cotação.
 Fazer minha cotação 
 Aponte a câmera 
 As coberturas, os valores e as condições variam conforme a seguradora e a apólice contratada.
 AUVP Corretora de Seguros · CNPJ 61.277.277/0001-50
 AUVP Wealth
 Planejamento patrimonial para proteger o que você construiu e organizar o que vai deixar.
 COMO A AUVP ATUA 
 1
 Planeja a passagem dos bens em vida, evitando disputas 
 2
 Estrutura holding, offshore ou domicílio fiscal, conforme o caso 
 3
 Segue a lei brasileira e internacional, com suporte jurídico e contábil 
 O que é?
 A divisão de planejamento patrimonial da AUVP Capital. Um time de especialistas em direito tributário, societário, contabilidade e finanças, que estrutura a sucessão, a proteção e a carga tributária do seu patrimônio.
 TIME DE ESPECIALISTAS Direito tributário
 Direito societário
 Contabilidade
 Finanças
 ESTRUTURAM NO SEU PATRIMÔNIO A sucessão
 A proteção
 A carga tributária
 Para quem?
 É para 
 Famílias, empresários e grupos familiares que querem: organizar bens no Brasil ou no exterior; 
 planejar a sucessão; 
 reduzir impostos de forma legal; 
 se preparar para morar fora. 
 Não é para quem 
 quer esconder patrimônio ou fugir de impostos; 
 não pode compartilhar informações da família; 
 espera resultado imediato. 
 Planejamento patrimonial é trabalho de médio e longo prazo. 
 Soluções
 01 Planejamento sucessório 
 Organiza em vida a passagem dos bens aos herdeiros, reduz custos de inventário e evita disputas na família.
 02 Holding patrimonial e empresarial 
 Uma empresa que concentra bens e investimentos, simplifica a gestão e a sucessão e pode reduzir impostos.
 03 Estruturação offshore 
 Empresa no exterior para internacionalizar o patrimônio, declarada à Receita Federal e ao Banco Central.
 04 Mudança de domicílio fiscal 
 Saída fiscal do Brasil planejada e comunicada à Receita, sem pagar imposto duas vezes.
 Fale com um especialista da AUVP e organize o seu patrimônio.
 Falar com um especialista 
 Aponte a câmera 
 Nenhuma estrutura garante isenção de tributos. As soluções seguem a legislação brasileira e internacional e são desenhadas com suporte jurídico, contábil e regulatório.
 AUVP Capital · auvpcapital.com.br
 AUVP Corporate
 A conta PJ da AUVP com o BTG Pactual: pagamentos, recebimentos e folha num só lugar, com atendimento de gente que entende do seu negócio.
 COMO A AUVP ATUA 
 1
 Abre a conta PJ com o BTG Pactual 
 2
 Centraliza pagamentos, recebimentos e folha num só lugar 
 3
 Atende com gente que entende do seu negócio 
 O que é?
 Uma plataforma de gestão financeira para micro, pequenas e médias empresas.
 Conta PJ, folha de pagamento, conciliação, cartões e integração com o seu ERP, operados em parceria com o BTG Pactual.
 Sua empresa em uma só plataforma micro, pequenas e médias empresas 
 Conta PJ 
 Folha de pagamento 
 Conciliação 
 Cartões 
 Integração com o ERP 
 Operado em parceria com o BTG Pactual 
 O que a sua empresa tem?
 Conta PJ 
 Boletos em lote com Pix, transferências instantâneas, várias contas centralizadas e relatórios em tempo real.
 Folha de pagamento 
 Salários, tributos e encargos com validação prévia dos valores e controle de aprovações.
 Ecossistema AUVP 
 Câmbio, consultoria e investimentos para a empresa.
 Na prática
 Pix ilimitado e sem custo. 
 Pagamentos, tributos e folha automatizados. 
 DDA para pagar e gerenciar os boletos do CNPJ. 
 Integração com ERP via API ou CNAB. 
 Perfis de usuário com níveis de acesso diferentes. 
 Extratos e relatórios em tempo real. 
 Fale com um especialista da AUVP e abra a conta PJ da sua empresa.
 Falar com um especialista 
 Aponte a câmera 
 A AUVP é correspondente bancário do BTG Pactual, responsável pelos produtos e serviços financeiros apresentados.
 AUVP Capital · auvpcapital.com.br
 Invista em ETF com método .
Não com achismo.
 Nossos ETFs foram desenvolvidos com metodologias próprias, transparentes e desenhadas para atender aos diferentes objetivos da sua carteira e momento de vida.
 AUVP11 Ações por fundamentos 
 O primeiro ETF brasileiro 100% fundamentalista, inspirado na metodologia do Diagrama do Cerrado.
 Taxa de administração: 0,49% a.a. 
 AUPO11 Renda fixa com liquidez 
 Mais liquidez do que as caixinhas de bancos, com carteira de títulos do Tesouro indexados à Selic.
 Taxa de administração: 0,15% a.a. 
 AREA11 Renda mensal atrelada ao IPCA 
 O primeiro ETF de títulos públicos com pagamento de rendimentos mensais aos cotistas.
 Taxa de administração: 0,30% a.a. 
 ABTC11 Bitcoin e renda fixa 
 Combina Bitcoin e renda fixa e ajusta a alocação conforme o medo ou a ganância do mercado de criptoativos.
 Taxa de administração: 0,39% a.a. 
 O que é um ETF?
 Um ETF é um fundo de índice negociado na bolsa. Cada cota acompanha um índice, e você compra e vende pela sua corretora, como uma ação.
 Cada ETF AUVP replica um índice Teva com metodologia própria e transparente, em fundos do BTG Pactual.
 O índice de cada ETF
 ETF Índice que replica Taxa de administração 
 AUVP11 Índice Teva Ações Fundamentos (IAFD) 0,49% a.a. 
 AUPO11 Índice Teva ITBR Liquidez 0,15% a.a. 
 AREA11 Índice Teva ITBR IPCA Rendimento 0,30% a.a. 
 ABTC11 Índice Teva Bitcoin Fear Arbitrage 0,39% a.a. 
 Por que os ETFs AUVP
 Metodologias próprias e transparentes. 
 Taxas de administração de 0,15% a 0,49% ao ano. 
 Compra e venda na bolsa, como uma ação. 
 Fundos do BTG Pactual. 
 Conheça a carteira, a metodologia e a rentabilidade de cada ETF.
 Conhecer os ETFs 
 Aponte a câmera 
 Aviso de transparência: A AUVP recebe remuneração relacionada a todos os ETFs deste site. A AUVP recebe remuneração relacionada a todos os ETFs deste PDF. 
 Este material tem caráter exclusivamente informativo e não constitui oferta, recomendação ou solicitação de compra ou venda de qualquer ativo. ETFs são fundos de índice negociados em bolsa e estão sujeitos a riscos, inclusive de mercado. Rentabilidade passada não representa garantia de rentabilidade futura. Antes de investir, leia o regulamento e os documentos oficiais de cada fundo, disponíveis nas páginas dos ETFs no site do BTG Pactual.
 AUVP Capital · auvpetfs.com.br
```

### Apresentação de onboarding da AUVP Escola
Público: aluno recém-matriculado, na chamada de boas-vindas. Etapas: 5-onboarding.

```text
Onboarding AUVP 
 Bem-vindos à AUVP !
 Esse é o seu guia prático para acessar tudo dentro do nosso ecossistema.
 Antes de começar
 Como funciona a sua jornada
 Duração
 1 ano
 Após a live inaugural:
 Treinamento da AUVP
 Atualizações de mercado semanais
 Diagrama do Cerrado
 Minhas Finanças
 Analítica
 Acesso imediato
 Já liberado hoje
 Módulo de boas-vindas
 Guia básico da plataforma
 Comunidade
 Abertura de conta
 01 
 Bloco 1
 Acesso e cadastro
 minha.auvp.com.br 
 Sua porta de entrada
 Tudo começa na Minha AUVP 
 É por ela que você acessa a plataforma de aulas, a comunidade e todas as ferramentas. Salve esse link nos favoritos!
 Acessar Minha AUVP 
 02 
 Bloco 2
 Aulas, comunidade e ferramentas
 Por dentro da plataforma
 Tudo o que você tem acesso
 01 Plataforma de aulas 
 02 Comunidade 
 03 Minhas Finanças 
 04 Diagrama do Cerrado 
 05 Analítica 
 Plataforma de aulas 
 Print da plataforma de aulas assets/img/aulas.png 
 Mais de 120 aulas gravadas, do zero ao avançado, para você estudar no seu ritmo, quando e onde quiser.
 Abrir 
 Comunidade 
 Print da comunidade assets/img/comunidade.png 
 A maior comunidade de investidores do Brasil, para tirar dúvidas com especialistas e trocar experiências com outros alunos.
 Abrir 
 Minhas Finanças 
 Print do Minhas Finanças assets/img/minhas-financas.png 
 Organize seu orçamento e acompanhe sua vida financeira.
 Abrir 
 Diagrama do Cerrado 
 Print do Diagrama do Cerrado assets/img/diagrama-cerrado.png 
 Ferramenta de rebalanceamento que mantém a sua carteira protegida e otimizada conforme as mudanças do mercado.
 Abrir 
 Analítica 
 Print da Analítica assets/img/analitica.png 
 Consulta de dados sobre ações e fundos imobiliários para apoiar as suas decisões de investimento, sem recomendações.
 Abrir 
 AUVP Sempre
 Caso deseje, você ainda consegue permanecer conosco após esse 1 ano.
 Lives semanais
 Atualizações de mercado, ao vivo , toda semana
 Ao vivo 
 Seg
 Ter
 Qua
 Qui
 Sex
 Sáb
 Dom
 Toda segunda-feira
 19h
 Encontros semanais fixos nos 2 primeiros meses do seu acesso.
 Encontros ao vivo
 Conteúdos extras para você aprofundar seus estudos e acompanhar o que movimenta o mercado no Brasil e no mundo.
 Tudo fica gravado
 Não conseguiu participar na hora? Tudo bem. Assista no seu tempo, direto pela Comunidade.
 Sua tarefa de casa Seus primeiros passos para se ambientar 
 01 
 Acesse a plataforma de aulas 
 Entre pela Minha AUVP e conheça a área de aulas. 
 02 
 Assista aos dois primeiros módulos disponíveis 
 O ponto de partida para aproveitar toda a sua jornada. 
 Abrir tópico 
 03 
 Apresente-se na comunidade 
 Responda o tópico “Apresente-se” do Raul. 
 03 
 Bloco 3
 Ecossistema e serviços AUVP
 Conhecendo a AUVP Capital
 A mesma metodologia que é usada na escola, agora cuidando do seu patrimônio 
 Entrega de qualidade
 O mesmo padrão das aulas é levado a sua experiência.
 Clareza absoluta
 Sem taxas e sem letras miúdas. Você tem conhecimento total sobre os custos.
 TOP 1 
 Esse padrão de entrega nos tornou a consultoria nº 1 do BTG Pactual por dois anos consecutivos 
 AUVP Capital + BTG Pactual
 Onde a sua conta fica 
 AUVP Capital
 Sua conta
 Seus investimentos
 Seu atendimento
 Parceiro de infraestrutura BTG Pactual , a plataforma e a tecnologia por trás da sua conta.
 Você abre sua conta na AUVP Capital e fica com o melhor dos dois: a metodologia AUVP com a infraestrutura de um grande banco parceiro.
 Abriu a conta, desbloqueou 
 Carteiras recomendadas
 Previdência privada
 Corretagem zero ³ 
 Cashback em renda fixa
 Relatórios exclusivos
 ³ Referente às operações de renda variável na conta nacional.
 Abrir minha conta 
 Como cobramos
 Do mesmo lado da mesa que você 
 Alinhamento total de interesses. Trabalhamos com o modelo fee-based: sem comissão, sem rebate e sem meta de produto. Dessa forma, o nosso único objetivo é proteger e rentabilizar o seu patrimônio ao longo do tempo.
 01 Sem comissão
 Diferente do mercado tradicional, a gente não ganha comissão pelos produtos que você compra.
 02 Sem entrelinhas
 O custo do serviço fica 100% separado do custo dos ativos.
 03 Taxa fixa e transparente
 Nós cobramos um percentual fixo e totalmente transparente sobre o seu patrimônio investido.
 Modelos de contratação
 Em todos os planos 
 Kinvo Premium por até 12 meses, conforme disponibilidade e elegibilidade ² 
 Relatório semanal com notícias e análise do cenário macroeconômico
 Se Vira Aí 
 Me Diz O Que Fazer 
 Resolve Aí 
 Plano "Se Vira Aí" · Autoatendimento
 O membro investe com autonomia total, usando a plataforma e usufruindo dos benefícios de ser membro da AUVP Capital.
 Cashback em renda fixa e aluguel de ações
 Operações sem cobrança de corretagem ³ 
 Taxa
 0,025% a 0,033% a.m. 
 (0,3% a 0,4% a.a.)
 Plano "Me Diz O Que Fazer" · Básico
 Orientação em investimentos para quem quer definir a direção na hora de montar ou ajustar a carteira.
 Direcionamento para seus investimentos, sob demanda
 Relatórios diários com os melhores investimentos em renda fixa
 Relatórios mensais de análises do cenário macroeconômico
 Taxa
 0,075% a.m. 
 (0,9% a.a.)
 Atendimento exclusivamente pelo WhatsApp e sob demanda
 Plano "Resolve Aí" · Consultoria completa
 Um serviço de consultoria completa, com acompanhamento ativo, personalização e responsabilidade técnica sobre o patrimônio orientado. Para patrimônios a partir de R$ 300 mil.
 Reuniões bimestrais de alinhamento
 Consultor dedicado via WhatsApp
 Estratégia de alocação 100% personalizada
 Taxa
 Definida conforme o patrimônio orientado
 (variável)
 ² As condições de disponibilidade do Kinvo devem ser consultadas
 ³ Referente às operações de renda variável na conta nacional.
 Na prática
 Abra sua conta na AUVP Capital 
 Ao abrir uma conta, você terá acesso às plataformas de investimentos e banking .
 Investimentos
 Ambiente para acessar o mercado financeiro, investir e acompanhar ativos, com opção de suporte por consultoria.
 Conta Banking
 Utilizada para a movimentação financeira do dia a dia, com total controle e agilidade.
 Como abrir
 abrir link 
 Diretamente pelo nosso link. Os códigos para troca de assessoria estão na página de planos .
 Importante
 Tenha em mãos documento oficial com foto dentro da validade.
 Quem tem o BC Protege+ ativo deve desabilitá-lo.
 Foto da comunidade AUVP envie o link da imagem 
 Muito além de uma escola
 Nós cuidamos da sua vida financeira 
 Além da escola e da consultoria, um ecossistema completo de serviços para você.
 04 
 Bloco 4
 Avisos e próximos passos
 Antes de ir
 Próximos passos e avisos importantes 
 Três coisas para você fazer depois deste encontro.
 Módulo Boas-Vindas
 Acesse a plataforma e assista à aula introdutória.
 É importante assistir antes do nosso primeiro encontro oficial ao vivo!
 Conta AUVP Capital
 Caso seja do seu interesse, inicie hoje mesmo o processo de abertura de conta.
 Gestão integrada de banking e investimentos sem conflito de interesses.
 Live Inaugural
 Fique de olho nos nossos grupos! Em breve enviaremos a data exata da sua Live Inaugural.
 Anote na agenda para não perder o pontapé inicial.
 Sua vez
 Ficou alguma dúvida? 
 Pode perguntar! E enquanto isso, conta pra gente o que achou deste onboarding.
 Avalie este encontro
 O link da avaliação está fixado no chat da chamada. É rapidinho!
 Muito obrigada!
 Seja muito bem-vindo(a) à AUVP. Nos vemos na comunidade!
```
