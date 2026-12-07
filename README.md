# Documentos dos closers AUVP

Todos os materiais de venda e de atendimento ficam num lugar só. Cada fato (taxa, prazo, valor mínimo, link, CNPJ, aviso legal) é escrito **uma única vez** na `fonte/`, e os documentos são gerados a partir dela.
Para mudar uma taxa, por exemplo, você edita um arquivo, roda o build e todos os documentos que citam essa taxa saem atualizados.

## Onde está cada coisa

| Pasta / arquivo | O que é |
|---|---|
| [`jornada.md`](jornada.md) | As etapas da jornada do cliente e o documento de cada uma. **Comece por aqui.** |
| [`dist/`](dist/) | **Documentos prontos para usar e enviar.** Gerados automaticamente: não edite. |
| [`fonte/`](fonte/) | Fonte única dos fatos: `empresa.yml`, `escola.yml` e um arquivo por produto em `produtos/`. |
| [`documentos/`](documentos/) | Templates: o layout e o texto de cada documento, com marcações `{{ }}` no lugar dos fatos. |
| [`documentos.yml`](documentos.yml) | Catálogo: quais documentos existem, em que etapa entram e com quais UTMs. |
| [`divergencias.md`](divergencias.md) | Conflitos entre documentos esperando decisão. |
| [`originais/`](originais/) | Arquivos como foram recebidos, para consulta. |

## Atualizar uma informação

1. Encontre o fato em `fonte/` (ex.: a taxa mínima do crédito está em `fonte/produtos/credito.yml`, `garantia_imovel.taxa_minima_ipca`).
2. Edite o valor.
3. Gere os documentos:
   ```
   python scripts/build.py
   ```
4. Abra os arquivos em `dist/` e confira, principalmente as lâminas. Elas têm altura fixa, e um texto mais longo pode ser cortado.
5. Faça o commit da `fonte/` **e** da `dist/` juntos.

Para conferir se a `dist/` está em dia com a fonte sem gravar nada: `python scripts/build.py --checar`.

Na primeira vez, instale as dependências: `python -m pip install -r requirements.txt`.

## Marcações nos templates

| Marcação | Vira |
|---|---|
| `{{ credito.garantia_imovel.taxa_minima_ipca }}` | o texto da fonte (`1,19%`) |
| `{{ link credito.cta }}` | a URL da fonte, já com as UTMs do documento (definidas no `documentos.yml`) |
| `{{ qr credito.cta }}` | o QR Code do mesmo link, como imagem embutida |
| `{{ arquivo assets/logo-auvp-capital.png }}` | o arquivo embutido em base64, para o HTML funcionar sozinho, sem internet |

O primeiro nome é o arquivo da fonte (`credito` = `fonte/produtos/credito.yml`) e o resto é o caminho dentro dele.

**O que vai para a fonte:** números, condições, regras de elegibilidade, links, nomes de planos, CNPJs e avisos legais, ou seja, tudo que pode mudar ou aparecer em mais de um documento.
**O que fica no template:** o texto de apresentação próprio daquele documento.

O build interrompe sem gravar nada se uma marcação aponta para uma chave que não existe. Ele também **avisa** quando acha, num template, um valor com número que já está na fonte escrito direto (ex.: `USD 5 mil` digitado à mão), para trocar pela marcação.

## Adicionar um documento novo

Veja o passo a passo no fim de [`jornada.md`](jornada.md).
