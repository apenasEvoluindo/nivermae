// ============================================================
// TODO O TEXTO DO SITE FICA AQUI.
// Edite à vontade — não precisa mexer nos componentes para
// trocar frases, títulos ou mensagens.
// ============================================================

export const MOM_DEFAULT_NAME = "Mãe";

// ============================================================
// FOTOS DO SITE
// Coloque os arquivos de imagem dentro da pasta `public/photos/`
// com exatamente estes nomes (jpg, png ou webp — só ajuste a
// extensão abaixo se usar outro formato). Assim que você fizer
// isso, o site já publica com as fotos certas para todo mundo,
// sem precisar de upload nem de localStorage.
// ============================================================
export const PHOTOS = {
  "gallery-1": "/photos/gallery-1.jpg",
  "gallery-2": "/photos/gallery-2.jpg",
  "gallery-3": "/photos/gallery-3.jpg",
  "gallery-4": "/photos/gallery-4.jpg",
  "gallery-5": "/photos/gallery-5.jpg",
  "gallery-6": "/photos/gallery-6.jpg",
  "puzzle-photo": "/photos/puzzle.jpg",
};

export const WELCOME = {
  kicker: "um presente para você",
  subtitleLines: [
    "Antes de qualquer festa, qualquer bolo, qualquer presente ",
    "existe isto: um site simples para lembrar você de",
    "como é amada.",
  ],
  button: "Começar",
};

export const GALLERY = {
  eyebrow: "galeria",
  title: "Instantes que guardo com carinho",
  lead: "Toque em uma foto para vê-la de perto.",
  items: [
    { key: "gallery-1" },
    { key: "gallery-2" },
    { key: "gallery-3" },
    { key: "gallery-4" },
    { key: "gallery-5" },
    { key: "gallery-6" },
  ],
};

export const LETTERS = {
  eyebrow: "cartinhas",
  title: "Coisas que eu queria ter dito antes",
  lead: "Abra cada envelope, com calma.",
  items: [
    {
      id: "obrigado",
      title: "Obrigado",
      body: "Obrigado por cada noite mal dormida cuidando de mim, por cada sacrifício que eu nem sei que você fez, por escolher o meu bem antes do seu, sempre. Nada disso passou despercebido.",
    },
    {
      id: "desculpa",
      title: "Desculpa",
      body: "Desculpa pelas vezes que eu pareço não importar com as coisas.",
    },
    {
      id: "para-sempre",
      title: "Para sempre",
      body: "Uma parte de mim continua sendo aquele filho, no seu colo. Isso nunca muda.",
    },
  ],
};

export const PUZZLE = {
  eyebrow: "quebra-cabeça",
  title: "Vamos montar esse momento juntas?",
  lead: "Monte as peças, uma a uma.",
  shuffleButton: "Embaralhar de novo",
  size: 3, // grade 3x3 = 9 peças. Pode trocar para 4 (4x4 = 16 peças), etc.
  winText:
    "Assim como essas peças, cada pedaço da minha história só faz sentido porque você está nele. Obrigado por montar, comigo, a vida inteira.",
  // {name} é substituído automaticamente pelo nome configurado
  winTitle: "Conseguimos, {name}!",
  winFinal: "Feliz Aniversário, {name}! Eu te amo! 💛",
};

export const FINAL = {
  text: "Que Deus lhe dê muitos anos de vida, lhe abençoe, te guarde e proteja.",
  sign: "com todo o meu amor ~ Marcos Ferreira",
  // {name} é substituído automaticamente pelo nome configurado
  titleLine1: "Feliz aniversário, {name}.",
  titleLine2: "Eu te amo, hoje e sempre.",
};

// Troca {name} pelo nome configurado no painel "Personalizar"
export function withName(text, name) {
  return text.replace(/\{name\}/g, name);
}
