// Product names, descriptions and photos come from the client's catalogue PDF (PREÇOS_FOTOS_PESOS_SKU_S - PRODUTOS).
function galleryPhoto(name: string) {
  return `/images/e-${name}`;
}

function photo(name: string) {
  return `/images/${name}`;
}

export type Product = { name: string; detail: string; description?: string; photos: string[] };
export type Category = { name: string; tagline: string; products: Product[]; alsoAvailable: string[] };

export const catalog: Category[] = [
  {
    name: "Camisetas",
    tagline: "Malha PV, PP, algodão e Dry Fit",
    products: [
      { name: "Camiseta Manga Curta", detail: "Malha PV", photos: [photo("camiseta-pv-1.webp"), photo("camiseta-pv-2.webp")], description: "Composição: 65% poliéster e 35% viscose. Secagem rápida, baixo encolhimento, proteção UV-30+ e tratamento antipilling que evita a formação de bolinhas. Camiseta em malha PV, ideal para uniformes profissionais, escolares e empresariais. Prática, versátil e com ótimo caimento, é uma excelente escolha para vestir sua equipe com conforto e identidade visual." },
      { name: "Camiseta Manga Curta", detail: "Malha PP 100% Poliéster", photos: [photo("camiseta-pp.webp"), photo("camiseta-pp-detalhes.jpg")], description: "Camiseta em malha PP, perfeita para uniformes personalizados e uso diário. Seu visual versátil combina com diferentes ambientes profissionais, oferecendo praticidade e uma apresentação alinhada para sua equipe." },
      { name: "Camiseta Manga Curta", detail: "Malha 100% Algodão", photos: [photo("camiseta-algodao.webp"), photo("camiseta-algodao-costas.jpg")], description: "Camiseta confeccionada em malha 100% algodão, ideal para quem valoriza o toque natural da fibra e o conforto no dia a dia. Uma ótima opção para uniformes profissionais, eventos e equipes personalizadas." },
      { name: "Camiseta Manga Curta", detail: "Malha Dry Fit com Elastano", photos: [photo("camiseta-dryfit-elastano.webp"), photo("camiseta-dryfit-elastano-costas.jpg")], description: "Composição: 95% poliéster e 5% elastano. Camiseta em malha Dry Fit com elastano, desenvolvida para unir praticidade, flexibilidade e liberdade de movimentos. Ideal para uniformes esportivos, atividades profissionais e equipes que buscam conforto." },
      { name: "Camiseta Manga Curta", detail: "Malha Dry Fit sem Elastano", photos: [photo("camiseta-dryfit.webp"), photo("camiseta-dryfit-2.jpg")], description: "Camiseta em malha Dry Fit sem elastano, uma opção versátil para uniformes esportivos, profissionais e promocionais. Seu design funcional é ideal para compor o visual da equipe com praticidade e personalidade." },
      { name: "Camiseta Baby Look Manga Curta", detail: "Malha 100% Algodão", photos: [photo("babylook-algodao.webp"), photo("babylook-algodao-2.jpg"), photo("babylook-algodao-3.jpg"), photo("babylook-algodao-4.jpg")], description: "Camiseta baby look em malha 100% algodão, com modelagem acinturada que valoriza a silhueta e proporciona um visual moderno. Ideal para uniformes femininos personalizados, empresas, eventos e equipes que buscam conforto, estilo e identidade visual." },
      { name: "Camiseta Manga Longa", detail: "Malha PV", photos: [photo("camiseta-ml-pv.webp"), photo("camiseta-ml-pv-2.jpg"), photo("camiseta-ml-pv-3.jpg"), photo("camiseta-ml-pv-4.jpg")], description: "Camiseta de manga longa em malha PV, ideal para uniformes profissionais, escolares e empresariais. Une versatilidade e praticidade em uma peça que valoriza a identidade visual da sua equipe." },
    ],
    alsoAvailable: ["Camiseta Manga Longa · Malha PP", "Camiseta Manga Longa · Malha 100% Algodão", "Camiseta Manga Longa · Malha Dry Fit com Elastano", "Camiseta Manga Longa · Malha Dry Fit sem Elastano"],
  },
  {
    name: "Camisas Polo",
    tagline: "Malha PV, piquet, Dry Fit e algodão",
    products: [
      { name: "Camisa Polo Manga Curta", detail: "Malha PV", photos: [photo("polo-pv.webp"), photo("polo-pv-costas.jpg"), photo("polo-pv-detalhe.jpg"), photo("polo-pv-modelo.webp")], description: "Camisa polo em malha PV, ideal para uniformes empresariais e profissionais. Seu visual alinhado combina praticidade e versatilidade, proporcionando uma apresentação elegante para sua equipe." },
      { name: "Camisa Polo Manga Curta", detail: "Malha Piquet", photos: [photo("polo-piquet.webp"), photo("polo-piquet-costas.jpg"), photo("polo-piquet-detalhe.jpg"), photo("polo-piquet-modelo.webp")], description: "Camisa polo em malha piquet, com textura característica e visual clássico. Ideal para uniformes corporativos, recepção, comércio e atendimento, valorizando a imagem profissional da sua empresa." },
    ],
    alsoAvailable: ["Camisa Polo Manga Curta · Malha Dry Fit", "Camisa Polo Manga Curta · Malha 100% Algodão", "Camisa Polo Manga Longa · Malha PV", "Camisa Polo Manga Longa · Malha Piquet", "Camisa Polo Manga Longa · Malha Dry Fit"],
  },
  {
    name: "Camisas Sociais",
    tagline: "Camisas masculinas e camisetes femininas",
    products: [
      { name: "Camisete Social Feminina Manga Curta", detail: "Malha 100% Algodão", photos: [photo("camisete-algodao-modelo.webp"), photo("camisete-algodao-costas.webp")] },
      { name: "Camisete Social Feminina Manga Curta", detail: "Malha Gabardine", photos: [photo("camisete-gabardine-2.webp"), photo("camisete-gabardine-1.webp"), photo("camisete-gabardine-3.jpg")] },
    ],
    alsoAvailable: ["Malha Tricoline com Elastano"],
  },
  {
    name: "Bermudas e Calças",
    tagline: "Brim e elanca colegial",
    products: [
      { name: "Bermuda", detail: "Brim", photos: [photo("bermuda-brim-2.webp"), photo("bermuda-brim-1.webp")], description: "Bermuda em brim, ideal para uniformes profissionais e atividades do dia a dia. Uma peça prática e versátil, indicada para equipes que precisam de um visual padronizado e funcional no ambiente de trabalho." },
      { name: "Bermuda", detail: "Elanca Colegial", photos: [photo("bermuda-elanca-2.webp"), photo("bermuda-elanca-1.webp")], description: "Bermuda em elanca colegial, ideal para uniformes escolares, esportivos e atividades coletivas. Uma opção versátil para compor conjuntos práticos e padronizados, conforme a necessidade de cada equipe." },
      { name: "Calça", detail: "Brim", photos: [photo("calca-brim-2.webp"), photo("calca-brim-1.webp")], description: "Calça em brim, indicada para uniformes profissionais que exigem praticidade e resistência no uso cotidiano. Ideal para empresas, equipes de manutenção e diferentes atividades que pedem um visual funcional." },
      { name: "Calça", detail: "Elanca Colegial", photos: [photo("calca-elanca-2.webp"), photo("calca-elanca-1.webp")], description: "Calça em elanca colegial, ideal para uniformes escolares, esportivos e conjuntos de uso coletivo. Uma opção versátil para compor um visual padronizado, com praticidade para a rotina diária." },
    ],
    alsoAvailable: [],
  },
  {
    name: "Moletons",
    tagline: "Moletom 2 ou 3 cabos",
    products: [
      { name: "Moletom Canguru 2 ou 3 Cabos", detail: "Capuz · Bolso canguru", photos: [photo("moletom-canguru-2.webp"), photo("moletom-canguru-1.webp")], description: "Moletom canguru com capuz e bolso frontal, disponível nas opções de tecido 2 ou 3 cabos. Ideal para uniformes de equipes, empresas e grupos, combinando estilo casual, praticidade e versatilidade." },
      { name: "Moletom Careca 2 ou 3 Cabos", detail: "Sem capuz · Sem bolso", photos: [photo("moletom-careca.webp")], description: "Moletom careca sem capuz e sem bolso, disponível nas opções de tecido 2 ou 3 cabos. Seu design clássico e versátil é ideal para uniformes personalizados, equipes e empresas que buscam um visual padronizado." },
    ],
    alsoAvailable: [],
  },
  {
    name: "Jaquetas",
    tagline: "Moletom, helanca e nylon semi-impermeável",
    products: [
      { name: "Jaqueta Moletom 2 ou 3 Cabos", detail: "Com botão · Gola · Bolso lateral · Manga normal", photos: [photo("jaqueta-moletom-2.webp"), photo("jaqueta-moletom-1.webp")], description: "Jaqueta com botão, gola, bolsos laterais e mangas tradicionais, disponível em moletom de 2 ou 3 cabos. Ideal para uniformes personalizados e equipes que buscam uma peça versátil para o dia a dia." },
      { name: "Jaqueta Nylon Semi-impermeável", detail: "Com zíper · Gola · Bolso lateral · Manga normal · Forro fibra", photos: [photo("jaqueta-nylon-gola-2.webp"), photo("jaqueta-nylon-gola-1.webp")], description: "Jaqueta com zíper, gola, bolsos laterais, mangas tradicionais e forro de fibra. Confeccionada em nylon semi-impermeável, é uma opção prática para uniformes profissionais e equipes que precisam de proteção leve contra a umidade." },
      { name: "Jaqueta Nylon Semi-impermeável", detail: "Com zíper · Capuz · Bolso lateral · Manga normal · Forro fibra", photos: [photo("jaqueta-nylon-capuz-2.webp"), photo("jaqueta-nylon-capuz-1.webp")], description: "Jaqueta com zíper, capuz, bolsos laterais, mangas tradicionais e forro de fibra. Produzida em nylon semi-impermeável, é ideal para uniformes e equipes que buscam praticidade em condições de umidade leve." },
    ],
    alsoAvailable: ["Malha Helanca Felpuda"],
  },
  {
    name: "Corta-ventos",
    tagline: "Gola padre ou capuz, com ou sem forro",
    products: [
      { name: "Corta-vento Gola Padre", detail: "Sem bolso · Com elástico · Manga normal", photos: [galleryPhoto("cortavento-padre-modelo-sem-fundo.webp"), galleryPhoto("cortavento-padre-sem-fundo.webp")], description: "Jaqueta corta-vento com gola padre, sem bolsos, mangas tradicionais e acabamento com elástico. Ideal para uniformes de equipes e empresas que buscam uma peça leve, prática e de visual esportivo." },
      { name: "Corta-vento com Capuz", detail: "Bolso lateral · Com elástico · Manga normal", photos: [galleryPhoto("cortavento-capuz-modelo-sem-fundo.webp"), galleryPhoto("cortavento-capuz-costas-sem-fundo.webp")], description: "Jaqueta corta-vento com capuz, bolsos laterais, mangas tradicionais e acabamento com elástico. Ideal para uniformes personalizados, oferecendo praticidade e um visual esportivo para equipes e empresas." },
    ],
    alsoAvailable: [],
  },
];

export const lookbook = [
  { image: galleryPhoto("modelo-polo-cinza.webp"), alt: "Modelo vestindo camisa polo cinza" },
  { image: galleryPhoto("modelo-polo-preta.webp"), alt: "Modelo vestindo camisa polo preta" },
  { image: galleryPhoto("modelo-regata-bermuda.webp"), alt: "Modelo com regata e bermuda personalizadas" },
  { image: galleryPhoto("modelo-camiseta-branca-sem-fundo.webp"), alt: "Modelo vestindo camiseta branca" },
  { image: galleryPhoto("modelo-regata-calca.webp"), alt: "Modelo com regata e calça" },
  { image: galleryPhoto("modelo-regata-costas.webp"), alt: "Regata com estampa personalizada nas costas" },
  { image: galleryPhoto("polo-piquet-modelo.webp"), alt: "Camisa polo feminina preta" },
  { image: galleryPhoto("cortavento-padre-modelo-sem-fundo.webp"), alt: "Corta-vento bordô com logotipo bordado" },
];
