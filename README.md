# Documentos dos closers AUVP

Todos os materiais de venda e de atendimento ficam num lugar só. Cada fato (taxa, prazo, valor mínimo, link, CNPJ, aviso legal) é escrito **uma única vez** na `fonte/`, e os documentos são gerados a partir dela.
Para mudar uma taxa, por exemplo, você edita um arquivo, roda o build e todos os documentos que citam essa taxa saem atualizados.

## A plataforma

A **Central dos Closers** é um site protegido por senha, publicado na Vercel, com cinco seções:

- **Jornada:** as etapas da venda por trilha (Escola, Capital), com objetivo, critérios de passagem, documentos e lacunas.
- **Documentos:** a biblioteca, com miniatura, abrir, baixar PDF ou HTML e os links e QR Codes de cada material.
- **Fatos:** a base de fatos pesquisável, com o documento em que cada fato aparece.
- **Assistente:** a base de conhecimento (`CONHECIMENTO.md`) e as instruções para um Projeto no claude.ai.
- **Em aberto:** as divergências de `divergencias.md`.

Cada closer escolhe o próprio nome no topo, e os links, QR Codes e HTML passam a sair com `utm_content=<id do closer>`. O time fica cadastrado em `fonte/closers.yml`.

## Onde está cada coisa

| Pasta / arquivo | O que é |
|---|---|
| [`fonte/`](fonte/) | Fonte única dos fatos: `empresa.yml`, `escola.yml`, `closers.yml` e um arquivo por produto em `produtos/`. |
| [`jornada.yml`](jornada.yml) | Trilhas e etapas da jornada. Gera o [`jornada.md`](jornada.md) e a página Jornada. |
| [`documentos.yml`](documentos.yml) | Catálogo: quais documentos existem, etapa, trilha, UTMs e se têm PDF. |
| [`documentos/`](documentos/) | Templates: layout e texto de cada documento, com marcações `{{ }}` no lugar dos fatos. |
| [`plataforma/`](plataforma/) | A interface do site (HTML, CSS e JS). Lê o `dados.json` gerado pelo build. |
| [`conhecimento/`](conhecimento/) | `CONHECIMENTO.md` (gerado) e `PROMPT.md` (instruções do assistente). |
| [`impressos/`](impressos/) | PDFs e miniaturas, gerados no seu computador por `scripts/imprimir.py`. |
| [`divergencias.md`](divergencias.md) | Conflitos entre documentos esperando decisão. |
| [`originais/`](originais/) | Arquivos como foram recebidos, para consulta. |
| `site/` | Saída do build (não vai para o Git; a Vercel gera a cada deploy). |

## Atualizar uma informação

1. Encontre o fato em `fonte/` (ex.: a taxa mínima do crédito está em `fonte/produtos/credito.yml`, `garantia_imovel.taxa_minima_ipca`).
2. Edite o valor e rode:
   ```
   python scripts/build.py
   ```
3. Se o documento tem PDF, gere de novo o PDF e a miniatura (precisa de Chrome ou Edge):
   ```
   python scripts/imprimir.py
   ```
4. Confira localmente com `python -m http.server 8090 --directory site` e abra http://localhost:8090. Nas lâminas, que têm altura fixa, veja se nenhum texto foi cortado.
5. Faça o commit de `fonte/`, `jornada.md`, `conhecimento/` e `impressos/` juntos. O push na `main` publica na Vercel.

`python scripts/build.py --checar` confere, sem gravar nada, se `jornada.md` e `conhecimento/` estão em dia com a fonte. Se um PDF estiver desatualizado, a biblioteca mostra um alerta no cartão do documento.

Na primeira vez, instale as dependências: `python -m pip install -r requirements.txt -r requirements-imprimir.txt`.

## Publicação na Vercel

1. O projeto `central-closers-auvp` está ligado a este repositório: cada push na `main` publica em produção, e as outras branches geram uma prévia.
2. Em Settings > Environment Variables fica `PLATAFORMA_SENHA`. Sem ela, o site responde bloqueado. Depois de trocar a senha, publique de novo (Deployments > Redeploy).
3. O `middleware.js` mostra uma tela de entrada só com senha. Quem acerta fica conectado por 30 dias. Trocar a senha desconecta todo mundo, e o link "Sair" no rodapé encerra a sessão.

## Marcações nos templates

| Marcação | Vira |
|---|---|
| `{{ credito.garantia_imovel.taxa_minima_ipca }}` | o texto da fonte (`1,19%`) |
| `{{ link credito.cta }}` | a URL da fonte, já com as UTMs do documento (definidas no `documentos.yml`) |
| `{{ qr credito.cta }}` | o QR Code do mesmo link, como imagem embutida |
| `{{ arquivo assets/logo-auvp-capital.png }}` | o arquivo embutido em base64, para o HTML funcionar sozinho, sem internet |
| `{{ svg assets/logo-auvp.svg }}` | o SVG colado direto no HTML (herda a cor do texto) |

O primeiro nome é o arquivo da fonte (`credito` = `fonte/produtos/credito.yml`) e o resto é o caminho dentro dele.

**O que vai para a fonte:** números, condições, regras de elegibilidade, links, nomes de planos, CNPJs e avisos legais, ou seja, tudo que pode mudar ou aparecer em mais de um documento.
**O que fica no template:** o texto de apresentação próprio daquele documento.

O build interrompe sem gravar nada se uma marcação aponta para uma chave que não existe. Ele também **avisa** quando acha, num template, um valor com número que já está na fonte escrito direto (ex.: `USD 5 mil` digitado à mão), para trocar pela marcação.

## Adicionar um documento novo

Veja o passo a passo no fim de [`jornada.md`](jornada.md).
