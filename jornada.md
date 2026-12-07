# Jornada do cliente AUVP e documentos de cada etapa

Este é o mapa de qual documento usar em cada momento. Toda etapa tem **objetivo**, **critério de entrada**, **critério de saída** e os **documentos** dela.
As etapas sem documento estão marcadas como lacunas: quando o material chegar, ele entra aqui e no [`documentos.yml`](documentos.yml).

> **Proposta para validar com o time comercial.** As etapas 1, 2 e 4 foram desenhadas sem documento de referência.
> Ajuste os nomes e critérios ao processo real antes de usar como padrão.

```
 1. Primeiro contato ─► 2. Diagnóstico ─► 3. Apresentação ─► 4. Fechamento ─► 5. Onboarding ─► 6. Relacionamento
                                             (Lâminas)                         (Apresentação      (Lâminas, cross-sell
                                                                                Escola)            AUVP Capital)
```

## 1. Primeiro contato
| | |
|---|---|
| Objetivo | Fazer contato com o lead e marcar o diagnóstico |
| Entrada | Lead chega (formulário, indicação, evento, aluno da Escola) |
| Saída | Diagnóstico agendado ou lead descartado |
| Documentos | **Lacuna:** roteiro de abordagem, modelos de mensagem |

## 2. Diagnóstico
| | |
|---|---|
| Objetivo | Entender perfil, patrimônio e objetivos, e definir qual produto faz sentido |
| Entrada | Diagnóstico agendado |
| Saída | Produto(s) indicado(s) e elegibilidade confirmada |
| Documentos | **Lacuna:** roteiro de diagnóstico, checklist de qualificação |
| Regras já na fonte | Consultoria: patrimônio a partir de `consultoria.patrimonio_minimo` · Câmbio PF: a partir de `cambio.minimo_pessoa_fisica` |

## 3. Apresentação
| | |
|---|---|
| Objetivo | Mostrar a solução indicada, com números e próximos passos |
| Entrada | Produto definido no diagnóstico |
| Saída | Lead com interesse e proposta solicitada |
| Documentos | [Lâminas de produto](dist/laminas/laminas-auvp.html): uma visão geral e uma lâmina por produto (Consultoria, Crédito, Câmbio, Seguros, Wealth, Corporate). Envie só a lâmina do produto, ou a visão geral para quem quer o panorama. |

## 4. Fechamento
| | |
|---|---|
| Objetivo | Tratar objeções, formalizar e concluir a contratação |
| Entrada | Proposta solicitada |
| Saída | Contrato assinado ou conta aberta |
| Documentos | **Lacuna:** proposta comercial, banco de objeções, passo a passo de contratação/abertura de conta |
| Já na fonte | Link de abertura de conta (`consultoria.abertura_conta`), planos e taxas (`consultoria.planos`) |

## 5. Onboarding
| | |
|---|---|
| Objetivo | Dar boas-vindas e ativar o aluno nas ferramentas da Escola |
| Entrada | Matrícula confirmada |
| Saída | Aluno acessou a Minha AUVP, viu o módulo de boas-vindas e sabe da live inaugural |
| Documentos | [Apresentação de onboarding](dist/onboarding/index.html): usada na chamada de boas-vindas. O Bloco 3 já apresenta a AUVP Capital e os planos. |

## 6. Relacionamento
| | |
|---|---|
| Objetivo | Acompanhar o cliente e oferecer as outras soluções do ecossistema |
| Entrada | Cliente ativo |
| Saída | Novo produto contratado (cross-sell) ou renovação (AUVP Sempre) |
| Documentos | [Lâminas de produto](dist/laminas/laminas-auvp.html) · **Lacuna:** material de renovação AUVP Sempre |

---

## Ao receber um documento novo
1. Coloque o arquivo original em `originais/`.
2. Compare os fatos dele (taxas, prazos, links, CNPJs, avisos) com a `fonte/` e registre o que divergir em [`divergencias.md`](divergencias.md).
3. Crie a pasta em `documentos/<nome>/`, troque os fatos pelas marcações `{{ }}` e cadastre no [`documentos.yml`](documentos.yml) com a etapa.
4. Atualize esta página: tire a lacuna da etapa e coloque o link para `dist/`.
