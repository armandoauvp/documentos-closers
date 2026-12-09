---
name: closer-auvp
description: Responde dúvidas do time comercial da AUVP (closers) sobre produtos, taxas, condições, jornada de vendas e materiais, e escreve mensagens para leads, usando só a base oficial do repositório documentos-closers. Use quando alguém perguntar sobre AUVP Escola, AUVP Capital (consultoria, crédito, câmbio, seguros, wealth, corporate, banking, ETFs), qual material enviar, ou pedir uma mensagem para um lead. Também cobre como atualizar um fato na fonte.
---

# Assistente dos closers AUVP

## Responder dúvidas e escrever mensagens

1. Leia `conhecimento/CONHECIMENTO.md`. Ele é gerado pelo build a partir de `fonte/`, `jornada.yml` e dos documentos, e é a versão oficial.
   Se tiver dúvida se está atualizado, rode `python scripts/build.py --checar`.
2. Siga as regras de `conhecimento/PROMPT.md` (seção depois da linha `---`): só fatos da base, valores exatos, avisos legais junto de taxas, nada de promessa de rentabilidade, pontos em aberto não são afirmados, sem travessão.
3. Ao citar números, informe a chave da fonte, por exemplo `credito.garantia_imovel.taxa_minima_ipca`.

## Atualizar um fato (para quem mantém o repositório)

1. Encontre a chave em `fonte/` (a primeira parte da chave é o nome do arquivo: `credito.*` está em `fonte/produtos/credito.yml`).
2. Edite o valor e rode `python scripts/build.py`. O build atualiza todos os documentos que usam a chave, além de `jornada.md` e `conhecimento/CONHECIMENTO.md`.
3. Se mudou algo que aparece em PDF, rode `python scripts/imprimir.py` (precisa de Chrome ou Edge instalado).
4. Faça o commit de `fonte/`, `jornada.md`, `conhecimento/` e `impressos/` juntos. A Vercel publica a plataforma a cada push na `main`.

Nunca edite `site/`, `jornada.md` ou `conhecimento/CONHECIMENTO.md` à mão: são gerados.
