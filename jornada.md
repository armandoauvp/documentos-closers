# Jornada do cliente AUVP e documentos de cada etapa

> **Gerado a partir de `jornada.yml` e `documentos.yml`. Não edite aqui:** edite o YAML e rode `python scripts/build.py`.
> A mesma jornada aparece, navegável, na página inicial da plataforma.

Toda etapa tem **objetivo**, **critério de entrada**, **critério de saída** e os **documentos** dela.
As lacunas são documentos que ainda não existem: quando o material chegar, cadastre no `documentos.yml`.

## Trilhas

- **AUVP Escola**: Venda do treinamento. Termina no onboarding do aluno.
- **AUVP Capital & Banking**: Consultoria, crédito, câmbio, seguros, wealth e corporate. Também é o cross-sell para alunos.

```
1. Primeiro contato → 2. Diagnóstico → 3. Apresentação → 4. Fechamento → 5. Onboarding → 6. Relacionamento
```

## Primeiro contato

| | |
|---|---|
| Trilhas | AUVP Escola, AUVP Capital & Banking |
| Objetivo | Fazer contato com o lead e marcar o diagnóstico. |
| Entrada | Lead chega (formulário, indicação, evento, aluno da Escola). |
| Saída | Diagnóstico agendado ou lead descartado. |
| Lacunas | Roteiro de abordagem, Modelos de mensagem |

## Diagnóstico

| | |
|---|---|
| Trilhas | AUVP Escola, AUVP Capital & Banking |
| Objetivo | Entender perfil, patrimônio e objetivos, e definir qual produto faz sentido. |
| Entrada | Diagnóstico agendado. |
| Saída | Produto(s) indicado(s) e elegibilidade confirmada. |
| Lacunas | Roteiro de diagnóstico, Checklist de qualificação |
| Regras na fonte | `consultoria.planos.resolve_ai.patrimonio_minimo` = R$ 300 mil · `cambio.minimo_pessoa_fisica` = USD 5 mil |

## Apresentação

| | |
|---|---|
| Trilhas | AUVP Escola, AUVP Capital & Banking |
| Objetivo | Mostrar a solução indicada, com números e próximos passos. |
| Entrada | Produto definido no diagnóstico. |
| Saída | Lead com interesse e proposta solicitada. |
| Documentos | Apresentação de vendas da AUVP Escola · Guia completo da AUVP Escola (WhatsApp) · Guia completo da AUVP Escola (formulário) · Lâminas de produto AUVP Capital |
| Como usar | Escola: envie o Guia completo. Capital: envie só a lâmina do produto indicado, ou a visão geral para quem quer o panorama. |

## Fechamento

| | |
|---|---|
| Trilhas | AUVP Escola, AUVP Capital & Banking |
| Objetivo | Tratar objeções, formalizar e concluir a contratação. |
| Entrada | Proposta solicitada. |
| Saída | Contrato assinado ou conta aberta. |
| Lacunas | Proposta comercial, Banco de objeções, Passo a passo de contratação e abertura de conta |
| Regras na fonte | `consultoria.abertura_conta` = https://auvpcapital.com.br/abertura-conta-pf/ · `consultoria.planos.se_vira_ai.taxa_anual` = 0,3% a 0,4% a.a. · `consultoria.planos.me_diz_o_que_fazer.taxa_anual` = 0,9% a.a. · `consultoria.planos.resolve_ai.taxa` = Definida conforme o patrimônio orientado |

## Onboarding

| | |
|---|---|
| Trilhas | AUVP Escola |
| Objetivo | Dar boas-vindas e ativar o aluno nas ferramentas da Escola. |
| Entrada | Matrícula confirmada. |
| Saída | Aluno acessou a Minha AUVP, viu o módulo de boas-vindas e sabe da live inaugural. |
| Documentos | Apresentação de onboarding da AUVP Escola |
| Como usar | A apresentação de onboarding é usada ao vivo, na chamada de boas-vindas. O Bloco 3 já apresenta a AUVP Capital. |

## Relacionamento

| | |
|---|---|
| Trilhas | AUVP Escola, AUVP Capital & Banking |
| Objetivo | Acompanhar o cliente e oferecer as outras soluções do ecossistema. |
| Entrada | Cliente ativo. |
| Saída | Novo produto contratado (cross-sell) ou renovação (AUVP Sempre). |
| Documentos | Lâminas de produto AUVP Capital |
| Lacunas | Material de renovação AUVP Sempre |

## Ao receber um documento novo

1. Coloque o arquivo original em `originais/`.
2. Compare os fatos dele (taxas, prazos, links, CNPJs, avisos) com a `fonte/` e registre o que divergir em `divergencias.md`.
3. Crie a pasta em `documentos/<nome>/`, troque os fatos pelas marcações `{{ }}` e cadastre no `documentos.yml` com as etapas e a trilha.
4. Se o documento preencher uma lacuna, tire-a do `jornada.yml`.
5. Rode `python scripts/build.py` e, para PDF e miniatura, `python scripts/imprimir.py`.
