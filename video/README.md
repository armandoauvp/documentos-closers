# Vídeo demonstrativo da Central de Novos Negócios

Vídeo de cerca de 1 min e 30 s, em 1920×1080, feito com [Remotion](https://www.remotion.dev). Mostra a Central em uso, com foco na Jornada.

As telas não são capturas de tela. São montadas com o CSS real da plataforma, os dados do `dados.json` e as miniaturas dos impressos. Por isso o vídeo acompanha as mudanças nos materiais.

## Como gerar

1. Na raiz do repositório, gere o site: `python scripts/build.py`
2. Aqui em `video/`, instale uma vez: `npm install`
3. Escolha o que fazer:
   - Para ver e ajustar no navegador: `npm run dev`
   - Para gerar o MP4: `npm run render` (o arquivo sai em `out/central-novos-negocios-demo.mp4`)

`npm run preparar` copia `../site` para `public/plataforma`. Os dois outros comandos já fazem isso antes de começar.

## Onde mexer

| Arquivo | O que tem |
|---|---|
| `src/Demo.tsx` | A ordem das cenas e as transições |
| `src/cenas/*.tsx` | Cada cena: os cliques do cursor, a rolagem, o zoom da câmera e as legendas |
| `src/plataforma/telas.ts` | A marcação das telas, espelhando `plataforma/app.js`. Ao mudar o app, espelhe a mudança aqui |
| `src/plataforma/Plataforma.tsx` | A "tela" da Central e o motor de quadros-chave |

Os quadros-chave apontam para elementos da tela por seletor CSS, como `[data-etapa="3-apresentacao"]`. Se um card mudar de lugar, o cursor e a rolagem acompanham sozinhos.

## Licença

O Remotion é gratuito para empresas de até 3 pessoas. Acima disso, a empresa precisa de licença: veja https://www.remotion.dev/license.
