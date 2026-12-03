# Guia de turismo na Rocinha

Site de divulgação do guia: sobre, galeria de lugares, comentários de visitantes e contato por WhatsApp e redes sociais.

É um site estático feito com Vue 3, Vite e Tailwind CSS v4. O conteúdo fica no código, sem painel nem banco de dados.

## Rodar localmente

```powershell
npm install
npm run dev
```

## Onde editar

| O que mudar | Onde |
|---|---|
| Nome, frase, textos, destaques, WhatsApp, redes, foto do guia | [src/config/guia.js](src/config/guia.js) |
| Fotos da galeria | `public/fotos/` + lista `galeria` em `guia.js` |
| Comentários exibidos | lista `comentarios` em `guia.js` |
| Título da aba e descrição do Google | [index.html](index.html) |
| Títulos fixos das seções | `src/components/*.vue` |

### Adicionar uma foto

1. Coloque o arquivo em `public/fotos/`, de preferência em WebP com cerca de 1600 px de largura.
2. Adicione um item em `galeria` dentro de `guia.js`:

```js
{ src: '/fotos/mirante.webp', titulo: 'Vista do alto', lugar: 'Mirante', legenda: 'Entardecer com vista para a cidade.' },
```

### Adicionar um comentário

Inclua um item em `comentarios` (nota de 1 a 5, data opcional em `AAAA-MM-DD`). Os exemplos que vêm no arquivo são fictícios: troque-os por depoimentos reais antes de publicar.

## Build e deploy

```powershell
npm run build
npm run preview
```

A pasta `dist/` é o site pronto. Pode ser publicada na Vercel ou na Netlify sem configuração extra (são um site estático, sem rotas).
