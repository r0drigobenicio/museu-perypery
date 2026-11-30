# Museu Histórico Virtual de PeryPery

Site estático: sem banco de dados, sem servidor, sem custo. Todo o conteúdo fica em **`acervo.js`** e as fotos na pasta **`fotos/`**.

## Arquivos

| Arquivo | Para que serve | Precisa editar? |
|---|---|---|
| `acervo.js` | Salas, textos e lista de fotos | **Sim, é aqui que você trabalha** |
| `fotos/` | As imagens do acervo | Sim, coloque as fotos aqui |
| `index.html`, `estilo.css`, `museu.js` | Estrutura, visual e interação | Não |

## Adicionar um item

1. Copie a foto para a pasta da sala, por exemplo `fotos/patrimonios/mercado-1.jpg`.
   Use nomes sem espaços e sem acentos. Prefira JPG com até ~1600 px no lado maior (fica leve e nítido).
2. Abra `acervo.js` e, dentro de `itens: [ ... ]` da sala, copie um item existente e mude os campos:

```js
{
  id: "mercado-publico",          // único, sem espaço/acento (vira o link)
  titulo: "Mercado Público",
  data: "1952",
  local: "Centro",
  resumo: "Uma ou duas frases que aparecem na placa ao lado do quadro.",
  moldura: "escura",              // opcional: "dourada", "escura" ou "clara"
  texto: `Primeiro parágrafo da história.

Segundo parágrafo (deixe uma linha em branco entre eles).`,
  fotos: [
    { arquivo: "fotos/patrimonios/mercado-1.jpg", legenda: "Fachada em 1960", credito: "Acervo de Fulano" },
    { arquivo: "fotos/patrimonios/mercado-2.jpg", legenda: "Interior", credito: "" }
  ]
},
```

3. Salve e recarregue a página. A ordem na lista é a ordem na parede.

Se esquecer uma vírgula ou aspas, a página fica em branco: aperte F12 → aba *Console* para ver a linha do erro.

## Criar uma sala nova

Copie um bloco inteiro de sala (de `{ id: "festas", ...` até o `}` que o fecha) e mude `id`, `nome` e `cor` (a cor da parede, em hexadecimal, ex.: `"#2b3a55"`). A sala aparece sozinha no menu.

## Linha do tempo

A sala `linha-do-tempo` (primeira em `acervo.js`) tem `tipo: "linha-do-tempo"`. Nela:

- cada item precisa do campo `ano` (só o número, sem aspas): `ano: 1910,`
- `data` é opcional e, se existir, aparece na ficha no lugar do ano (ex.: `data: "15 de março de 1910"`)
- os itens são ordenados pelo ano automaticamente, então pode adicioná-los em qualquer ordem
- a sala vira um caminho desenhado na parede, com um marco (ano + título) por evento; clicar no marco abre a ficha
- `fotos` é opcional: use `fotos: []` quando não houver uma foto do próprio evento, e a ficha abre só com o texto. Os marcos que têm foto mostram um pequeno ícone de câmera

Qualquer outra sala pode virar linha do tempo: basta adicionar `tipo: "linha-do-tempo"` e `ano` em cada item.

## Ver no computador

Basta abrir `index.html` com dois cliques. (Se preferir um servidor local: `python -m http.server` na pasta e acesse http://localhost:8000.)

## Publicar de graça

**Opção mais simples — Netlify Drop:** acesse app.netlify.com/drop e arraste a pasta inteira. Para atualizar, arraste de novo.

**Opção recomendada — GitHub Pages:** crie um repositório no GitHub, envie os arquivos e ative *Settings → Pages*. Você pode editar `acervo.js` e enviar fotos direto pelo site do GitHub, sem instalar nada, e fica com histórico de todas as alterações.

## Recursos do site

- Todas as salas ficam na mesma página, uma abaixo da outra, na ordem do `acervo.js`. Clicar numa aba do topo rola até a sala; a aba da sala que está na tela fica destacada.
- Cada sala começa pelo texto de abertura; as próximas obras aparecem à direita, sumindo num fade, para indicar que dá para puxar.
- Navegação arrastando/deslizando o dedo, clicando na obra vizinha, roda do mouse e teclado (← → Home End). Para ir direto a qualquer item, use o **Catálogo** com busca.
- Cada item tem link próprio (ex.: `.../#/festas/festas-juninas`) para compartilhar no WhatsApp.
- Clique no quadro em destaque para abrir a história completa e a galeria de fotos; clique na foto para ampliar.
- Funciona no celular.
