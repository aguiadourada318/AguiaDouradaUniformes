const reviewPhotos = import.meta.glob<{ url: string }>("../assets/reviews/*.asset.json", { eager: true, import: "default" });
function reviewPhoto(name: string) {
  const asset = reviewPhotos[`../assets/reviews/${name}.jpg.asset.json`];
  if (!asset) throw new Error(`Foto da avaliação ausente: ${name}`);
  return asset.url;
}

export const openingHours = [
  { days: "Segunda a sexta", periods: "08h às 12h · 13h às 18h" },
  { days: "Sábado", periods: "08h às 12h" },
];
export const reviews = [
  { name: "Eloir Koglin", initials: "EK", photo: reviewPhoto("eloir-koglin"), text: "Equipe conta com excelente atendimento, rápido e eficiente, com produtos de ótima qualidade e excelente acabamento. Parabéns 👏🏻" },
  { name: "Thaís Sousa", initials: "TS", photo: reviewPhoto("thais-sousa"), text: "Excelente trabalho, acabamento perfeito, entrega rápida e custo benefício muito bom! 👏🏽👏🏽👏🏽 Eu recomendo muito o serviço da empresa!!!" },
  { name: "Eduardo Alves", initials: "EA", photo: reviewPhoto("eduardo-alves"), text: "muito bom, atendimento nota 10 e produtos de excelentissima qualidade, recomendo, pode fazer sem medo, adorei!" },
  { name: "Bruna Cristina Oliveira", initials: "BC", photo: reviewPhoto("bruna-cristina-oliveira"), text: "Sou cliente faz anos e indico com segurança" },
  { name: "Vany Silva", initials: "VS", photo: reviewPhoto("vany-silva"), text: "Atendimento de primeira, super atenciosos e os produtos de excelente qualidade e entrega rápida! já sou cliente a mais de 5 anos 🤝✨" },
  { name: "Paulo Henrique", initials: "PH", photo: reviewPhoto("paulo-henrique"), text: "A melhor confecção, tecidos e produtos de boa qualidade, não vou me esquecer do ótimo atendimento do patrão se o Dirceu" },
  { name: "Rui Silva", initials: "RS", photo: reviewPhoto("rui-silva"), text: "Atendimento excelente!" },
  { name: "Josi Manutenção", initials: "JM", photo: reviewPhoto("josi-manutencao"), text: "Top super recomendo, qualidade atendimento e competência na entrega e na fabricação" },
  { name: "Uitajuci dias da costa", initials: "UC", photo: reviewPhoto("uitajuci-dias-da-costa"), text: "Excelente acabamento , capricho e excelência nas costuras super recomendo" },
];
export const contact = {
  address: "Rua Eduardo Manoel da Rosa, 299 - Serraria",
  city: "São José / SC",
  phone: "(48) 98837-4819",
  instagram: "@aguiadouradauniformes",
  instagramUrl: "https://instagram.com/aguiadouradauniformes",
  hours: ["Seg — Sex, 08h às 18h", "Sáb, 08h às 12h"],
  mapUrl: "https://maps.app.goo.gl/nv6YSatuDArwxLuB6",
  mapEmbedUrl: "https://www.google.com/maps?q=-27.5414976,-48.6406757&z=17&hl=pt-BR&output=embed",
};
