# Feliz Aniversário, Mãe 💛

Site emocional de aniversário feito em React + Vite. Este README te dá tudo
que você precisa para rodar o projeto localmente e editar do seu jeito.

## Como rodar

Você precisa ter o **Node.js** instalado (versão 18 ou mais recente).
Baixe em https://nodejs.org se ainda não tiver.

```bash
# 1. instale as dependências (só precisa fazer isso uma vez)
npm install

# 2. rode o site localmente, com hot-reload
npm run dev
```

Isso vai abrir o site em algo como `http://localhost:5173` — qualquer
alteração que você salvar no código aparece na hora.

Para gerar a versão final (pronta para publicar em qualquer hospedagem):

```bash
npm run build
```

Os arquivos prontos ficam na pasta `dist/`. Você pode publicar essa pasta
em serviços gratuitos como [Vercel](https://vercel.com),
[Netlify](https://netlify.com) ou [GitHub Pages](https://pages.github.com/).

## Onde editar cada coisa

```
src/
├── data/content.js       ← TODO o texto do site (títulos, mensagens,
│                             cartinhas, legendas) e o mapa PHOTOS.
│                             Comece por aqui!
├── styles.css             ← cores, fontes, espaçamentos, animações
├── App.jsx                 ← estrutura geral (ordem das seções)
├── public/photos/           ← as fotos de verdade vão aqui (veja abaixo)
└── components/
    ├── Welcome.jsx          → tela inicial
    ├── Gallery.jsx            → galeria de fotos
    ├── Letters.jsx             → cartinhas
    ├── Puzzle.jsx               → quebra-cabeça
    ├── Final.jsx                 → corações finais
    └── ... (peças menores reutilizadas pelos componentes acima)
```

### Trocar os textos
Abra `src/data/content.js`. Cada seção do site tem seu próprio objeto
(`WELCOME`, `GALLERY`, `LETTERS`, `PUZZLE`, `FINAL`) com os
textos em português simples — é só editar as strings. Para adicionar ou
remover um item da galeria ou das cartinhas, basta adicionar/remover um
objeto dentro do array `items`.

### Trocar as cores
Abra `src/styles.css` e edite as variáveis no topo, dentro de `:root`:

```css
:root {
  --bg-deep: #241726;      /* fundo principal (escuro) */
  --bg-wine: #3e2436;      /* fundo dos cartões */
  --accent-peach: #f3c6a5; /* destaque principal (títulos, botão) */
  --accent-coral: #e28b74; /* destaque secundário (corações, confete) */
  --accent-gold: #c9a469;  /* detalhes, linhas, "eyebrows" */
  --text-ivory: #fbf1e7;   /* cor do texto principal */
}
```

### Trocar as fontes
As fontes (Fraunces para títulos, Inter para o resto) são carregadas no
`index.html` via Google Fonts. Troque o link lá e o `font-family` em
`src/styles.css` para usar outras fontes.

### Sobre as fotos
As fotos **não usam mais localStorage** — elas ficam fixas no código, então
quando você publica o site, ele já aparece com as fotos certas para
qualquer pessoa que abrir o link (incluindo sua mãe, em qualquer aparelho).

Para trocar as fotos:

1. Coloque os arquivos de imagem dentro da pasta `public/photos/` (crie a
   pasta se ela não existir), usando exatamente estes nomes:
   `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg`, `gallery-4.jpg`,
   `gallery-5.jpg`, `gallery-6.jpg` (galeria) e `puzzle.jpg` (foto do
   quebra-cabeça).
2. Se algum arquivo estiver em outro formato (`.png`, `.webp`), ajuste a
   extensão correspondente no mapa `PHOTOS` em `src/data/content.js`.

Enquanto um arquivo não existir, o quadrado correspondente mostra só um
ícone de câmera no lugar — nada quebra.

### Trocar o tamanho do quebra-cabeça
Em `src/data/content.js`, dentro de `PUZZLE`, mude `size: 3` para `size: 4`
(4×4 = 16 peças) ou outro número — o grid se ajusta sozinho.

### Nome da mãe
Pode ser trocado direto no site pelo ícone de engrenagem (canto superior
direito), ou você pode mudar o valor padrão em `src/data/content.js`,
na constante `MOM_DEFAULT_NAME`.

## Estrutura técnica

- **React 18** com componentes funcionais e hooks
- **Vite** como bundler/dev server
- **lucide-react** para ícones
- Sem dependências pesadas de animação — tudo em CSS puro (`transition`,
  `@keyframes`) e um canvas simples para o confete, para manter o projeto
  leve e fácil de entender
- Totalmente responsivo (testado de ~360px até desktop grande)
- Respeita `prefers-reduced-motion` para quem tem essa preferência ativada

Feito com carinho. Boa edição! 💛
