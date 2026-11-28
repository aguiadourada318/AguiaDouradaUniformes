// Product names, descriptions and photos come from the client's catalogue PDF (PREÇOS_FOTOS_PESOS_SKU_S - PRODUTOS).
const galleryAssets = import.meta.glob<{ url: string }>("../assets/gallery/*.asset.json", { eager: true, import: "default" });
function galleryPhoto(name: string) {
  const asset = galleryAssets[`../assets/gallery/e-${name}.asset.json`];
  if (!asset) throw new Error(`Foto da galeria ausente: ${name}`);
  return asset.url;
}

const assets = import.meta.glob<{ url: string }>("../assets/catalog/*.asset.json", { eager: true, import: "default" });
function photo(name: string) {
  const asset = assets[`../assets/catalog/${name}.asset.json`];
  if (!asset) throw new Error(`Foto do catálogo ausente: ${name}`);
  return asset.url;
}

export type Product = { name: string; detail: string; description?: string; photos: string[] };
export type Category = { name: string; tagline: string; products: Product[]; alsoAvailable: string[] };

export const catalog: Category[] = [
  {
    name: "Camisetas",
    tagline: "Malha PV, PP, algodão e Dry Fit",
    products: [
      { name: "Camiseta Manga Curta", detail: "Malha PV", photos: [photo("camiseta-pv-1"), photo("camiseta-pv-2")], description: "Composição: 65% poliéster e 35% viscose. Secagem rápida, baixo encolhimento, proteção UV-30+ e tratamento antipilling que evita a formação de bolinhas. Camiseta em malha PV, ideal para uniformes profissionais, escolares e empresariais. Prática, versátil e com ótimo caimento, é uma excelente escolha para vestir sua equipe com conforto e identidade visual." },
      { name: "Camiseta Manga Curta", detail: "Malha PP 100% Poliéster", photos: [photo("camiseta-pp")], description: "Camiseta em malha PP, perfeita para uniformes personalizados e uso diário. Seu visual versátil combina com diferentes ambientes profissionais, oferecendo praticidade e uma apresentação alinhada para sua equipe." },
      { name: "Camiseta Manga Curta", detail: "Malha 100% Algodão", photos: [photo("camiseta-algodao")], description: "Camiseta confeccionada em malha 100% algodão, ideal para quem valoriza o toque natural da fibra e o conforto no dia a dia. Uma ótima opção para uniformes profissionais, eventos e equipes personalizadas." },
      { name: "Camiseta Manga Curta", detail: "Malha Dry Fit com Elastano", photos: [photo("camiseta-dryfit-elastano")], description: "Composição: 95% poliéster e 5% elastano. Camiseta em malha Dry Fit com elastano, desenvolvida para unir praticidade, flexibilidade e liberdade de movimentos. Ideal para uniformes esportivos, atividades profissionais e equipes que buscam conforto." },
      { name: "Camiseta Manga Curta", detail: "Malha Dry Fit sem Elastano", photos: [photo("camiseta-dryfit")], description: "Camiseta em malha Dry Fit sem elastano, uma opção versátil para uniformes esportivos, profissionais e promocionais. Seu design funcional é ideal para compor o visual da equipe com praticidade e personalidade." },
      { name: "Camiseta Baby Look Manga Curta", detail: "Malha 100% Algodão", photos: [photo("babylook-algodao")], description: "Camiseta baby look em malha 100% algodão, com modelagem acinturada que valoriza a silhueta e proporciona um visual moderno. Ideal para uniformes femininos personalizados, empresas, eventos e equipes que buscam conforto, estilo e identidade visual." },
      { name: "Camiseta Manga Longa", detail: "Malha PV", photos: [photo("camiseta-ml-pv")], description: "Camiseta de manga longa em malha PV, ideal para uniformes profissionais, escolares e empresariais. Une versatilidade e praticidade em uma peça que valoriza a identidade visual da sua equipe." },
    ],
    alsoAvailable: ["Camiseta Manga Longa · Malha PP", "Camiseta Manga Longa · Malha 100% Algodão", "Camiseta Manga Longa · Malha Dry Fit com Elastano", "Camiseta Manga Longa · Malha Dry Fit sem Elastano"],
  },
  {
    name: "Camisas Polo",
    tagline: "Malha PV, piquet, Dry Fit e algodão",
    products: [
      { name: "Camisa Polo Manga Curta", detail: "Malha PV", photos: [photo("polo-pv"), photo("polo-pv-modelo")], description: "Camisa polo em malha PV, ideal para uniformes empresariais e profissionais. Seu visual alinhado combina praticidade e versatilidade, proporcionando uma apresentação elegante para sua equipe." },
      { name: "Camisa Polo Manga Curta", detail: "Malha Piquet", photos: [photo("polo-piquet"), photo("polo-piquet-modelo")], description: "Camisa polo em malha piquet, com textura característica e visual clássico. Ideal para uniformes corporativos, recepção, comércio e atendimento, valorizando a imagem profissional da sua empresa." },
    ],
    alsoAvailable: ["Camisa Polo Manga Curta · Malha Dry Fit", "Camisa Polo Manga Curta · Malha 100% Algodão", "Camisa Polo Manga Longa · Malha PV", "Camisa Polo Manga Longa · Malha Piquet", "Camisa Polo Manga Longa · Malha Dry Fit"],
  },
  {
    name: "Camisas Sociais",
    tagline: "Camisas masculinas e camisetes femininas",
    products: [
      { name: "Camisete Social Feminina Manga Curta", detail: "Malha 100% Algodão", photos: [photo("camisete-algodao-modelo"), photo("camisete-algodao-costas")] },
      { name: "Camisete Social Feminina Manga Curta", detail: "Malha Gabardine", photos: [photo("camisete-gabardine-2"), photo("camisete-gabardine-1")] },
    ],
    alsoAvailable: ["Camisete Social Feminina Manga Curta · Malha Tricoline com Elastano", "Camisete Social Feminina Manga Longa · Malha 100% Algodão", "Camisete Social Feminina Manga Longa · Malha Gabardine", "Camisete Social Feminina Manga Longa · Malha Tricoline com Elastano", "Camisa Social Masculina Manga Curta · Malha 100% Algodão", "Camisa Social Masculina Manga Curta · Malha Gabardine", "Camisa Social Masculina Manga Curta · Malha Tricoline com Elastano", "Camisa Social Masculina Manga Longa · Malha 100% Algodão", "Camisa Social Masculina Manga Longa · Malha Gabardine", "Camisa Social Masculina Manga Longa · Malha Tricoline com Elastano"],
  },
  {
    name: "Bermudas e Calças",
    tagline: "Brim e elanca colegial",
    products: [
      { name: "Bermuda", detail: "Brim", photos: [photo("bermuda-brim-1"), photo("bermuda-brim-2")], description: "Bermuda em brim, ideal para uniformes profissionais e atividades do dia a dia. Uma peça prática e versátil, indicada para equipes que precisam de um visual padronizado e funcional no ambiente de trabalho." },
      { name: "Bermuda", detail: "Elanca Colegial", photos: [photo("bermuda-elanca-1"), photo("bermuda-elanca-2")], description: "Bermuda em elanca colegial, ideal para uniformes escolares, esportivos e atividades coletivas. Uma opção versátil para compor conjuntos práticos e padronizados, conforme a necessidade de cada equipe." },
      { name: "Calça", detail: "Brim", photos: [photo("calca-brim-1"), photo("calca-brim-2")], description: "Calça em brim, indicada para uniformes profissionais que exigem praticidade e resistência no uso cotidiano. Ideal para empresas, equipes de manutenção e diferentes atividades que pedem um visual funcional." },
      { name: "Calça", detail: "Elanca Colegial", photos: [photo("calca-elanca-1"), photo("calca-elanca-2")], description: "Calça em elanca colegial, ideal para uniformes escolares, esportivos e conjuntos de uso coletivo. Uma opção versátil para compor um visual padronizado, com praticidade para a rotina diária." },
    ],
    alsoAvailable: [],
  },
  {
    name: "Moletons",
    tagline: "Moletom 2 ou 3 cabos",
    products: [
      { name: "Moletom Canguru 2 ou 3 Cabos", detail: "Capuz · Bolso canguru", photos: [photo("moletom-canguru-2"), photo("moletom-canguru-1")], description: "Moletom canguru com capuz e bolso frontal, disponível nas opções de tecido 2 ou 3 cabos. Ideal para uniformes de equipes, empresas e grupos, combinando estilo casual, praticidade e versatilidade." },
      { name: "Moletom Careca 2 ou 3 Cabos", detail: "Sem capuz · Sem bolso", photos: [photo("moletom-careca")], description: "Moletom careca sem capuz e sem bolso, disponível nas opções de tecido 2 ou 3 cabos. Seu design clássico e versátil é ideal para uniformes personalizados, equipes e empresas que buscam um visual padronizado." },
    ],
    alsoAvailable: [],
  },
  {
    name: "Jaquetas",
    tagline: "Moletom, helanca e nylon semi-impermeável",
    products: [
      { name: "Jaqueta Moletom 2 ou 3 Cabos", detail: "Com botão · Gola · Bolso lateral · Manga normal", photos: [photo("jaqueta-moletom-2"), photo("jaqueta-moletom-1")], description: "Jaqueta com botão, gola, bolsos laterais e mangas tradicionais, disponível em moletom de 2 ou 3 cabos. Ideal para uniformes personalizados e equipes que buscam uma peça versátil para o dia a dia." },
      { name: "Jaqueta Nylon Semi-impermeável", detail: "Com zíper · Gola · Bolso lateral · Manga normal · Forro fibra", photos: [photo("jaqueta-nylon-gola-2"), photo("jaqueta-nylon-gola-1")], description: "Jaqueta com zíper, gola, bolsos laterais, mangas tradicionais e forro de fibra. Confeccionada em nylon semi-impermeável, é uma opção prática para uniformes profissionais e equipes que precisam de proteção leve contra a umidade." },
      { name: "Jaqueta Nylon Semi-impermeável", detail: "Com zíper · Capuz · Bolso lateral · Manga normal · Forro fibra", photos: [photo("jaqueta-nylon-capuz-2"), photo("jaqueta-nylon-capuz-1")], description: "Jaqueta com zíper, capuz, bolsos laterais, mangas tradicionais e forro de fibra. Produzida em nylon semi-impermeável, é ideal para uniformes e equipes que buscam praticidade em condições de umidade leve." },
    ],
    alsoAvailable: ["Jaqueta Moletom · Zíper · Gola · Bolso lateral · Manga raglan", "Jaqueta Moletom · Zíper · Gola · Bolso canguru · Manga normal", "Jaqueta Moletom · Zíper · Gola · Bolso canguru · Manga raglan", "Jaqueta Moletom · Zíper · Capuz · Bolso lateral · Manga normal", "Jaqueta Moletom · Zíper · Capuz · Bolso lateral · Manga raglan", "Jaqueta Moletom · Zíper · Capuz · Bolso canguru · Manga normal", "Jaqueta Moletom · Zíper · Capuz · Bolso canguru · Manga raglan", "Jaqueta Helanca Felpuda · Zíper · Gola · Bolso lateral · Manga normal", "Jaqueta Helanca Felpuda · Zíper · Gola · Bolso lateral · Manga raglan", "Jaqueta Helanca Felpuda · Zíper · Capuz · Bolso lateral · Manga normal", "Jaqueta Helanca Felpuda · Zíper · Capuz · Bolso lateral · Manga raglan", "Jaqueta Nylon Semi-impermeável · Zíper · Gola · Manga raglan · Forro fibra", "Jaqueta Nylon Semi-impermeável · Zíper · Capuz · Manga raglan · Forro fibra"],
  },
  {
    name: "Corta-ventos",
    tagline: "Gola padre ou capuz, com ou sem forro",
    products: [
      { name: "Corta-vento Gola Padre", detail: "Sem bolso · Com elástico · Manga normal", photos: [photo("cortavento-padre-modelo"), photo("cortavento-padre")], description: "Jaqueta corta-vento com gola padre, sem bolsos, mangas tradicionais e acabamento com elástico. Ideal para uniformes de equipes e empresas que buscam uma peça leve, prática e de visual esportivo." },
      { name: "Corta-vento com Capuz", detail: "Bolso lateral · Com elástico · Manga normal", photos: [photo("cortavento-capuz-modelo"), photo("cortavento-capuz-costas")], description: "Jaqueta corta-vento com capuz, bolsos laterais, mangas tradicionais e acabamento com elástico. Ideal para uniformes personalizados, oferecendo praticidade e um visual esportivo para equipes e empresas." },
    ],
    alsoAvailable: ["Gola Padre · Com elástico · Manga raglan", "Gola Padre · Sem elástico · Manga normal", "Gola Padre · Sem elástico · Manga raglan", "Capuz · Com elástico · Manga raglan", "Capuz · Sem elástico · Manga normal", "Capuz · Sem elástico · Manga raglan", "Capuz · Com elástico · Manga normal · Forro fibra", "Capuz · Com elástico · Manga raglan · Forro fibra", "Capuz · Sem elástico · Manga normal · Forro fibra", "Capuz · Sem elástico · Manga raglan · Forro fibra"],
  },
];

export const lookbook = [
  { image: galleryPhoto("modelo-polo-cinza"), alt: "Modelo vestindo camisa polo cinza" },
  { image: galleryPhoto("modelo-polo-preta"), alt: "Modelo vestindo camisa polo preta" },
  { image: galleryPhoto("modelo-regata-bermuda"), alt: "Modelo com regata e bermuda personalizadas" },
  { image: galleryPhoto("modelo-camiseta-branca"), alt: "Modelo vestindo camiseta branca" },
  { image: galleryPhoto("modelo-regata-calca"), alt: "Modelo com regata e calça" },
  { image: galleryPhoto("modelo-regata-costas"), alt: "Regata com estampa personalizada nas costas" },
  { image: galleryPhoto("polo-piquet-modelo"), alt: "Camisa polo feminina preta" },
  { image: galleryPhoto("cortavento-padre-modelo"), alt: "Corta-vento bordô com logotipo bordado" },
];
