import { ArrowUpRight, Instagram, Play } from "lucide-react";
import { contact } from "@/lib/company";
import first from "@/assets/instagram/publicacao-1.jpg.asset.json";
import second from "@/assets/instagram/publicacao-2.jpg.asset.json";
import third from "@/assets/instagram/publicacao-3.jpg.asset.json";

const posts = [
  { image: first.url, url: "https://www.instagram.com/aguiadouradauniformes/reel/Dg0i8spTuuB/", date: "11 de dezembro de 2026", alt: "Capa do vídeo com camiseta personalizada cinza" },
  { image: second.url, url: "https://www.instagram.com/aguiadouradauniformes/reel/Dgx5UZvR1aj/", date: "10 de dezembro de 2026", alt: "Capa do vídeo com modelo vestindo camiseta preta personalizada" },
  { image: third.url, url: "https://www.instagram.com/aguiadouradauniformes/reel/DgvNYfhRygO/", date: "9 de dezembro de 2026", alt: "Capa do vídeo com camisa polo bordada" },
];

export function InstagramPreview() {
  return <section id="instagram" className="section bg-secondary" aria-labelledby="instagram-title"><div className="site-container">
    <div className="instagram-heading"><div><div className="eyebrow"><Instagram size={18}/>Acompanhe no Instagram</div><h2 id="instagram-title">Nossa marca em movimento</h2><p className="section-intro">Uma prévia das nossas publicações. Toque em uma capa para assistir no Instagram.</p></div><a className="instagram-profile" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">{contact.instagram}<ArrowUpRight size={18}/></a></div>
    <div className="instagram-posts">{posts.map((post) => <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer" className="instagram-post" aria-label={`Ver publicação de ${post.date} no Instagram`}><div className="instagram-cover"><img src={post.image} alt={post.alt} width={640} height={1138} loading="lazy"/><span className="instagram-play"><Play size={22} fill="currentColor"/></span></div><div className="instagram-caption"><span>{post.date}</span><ArrowUpRight size={18}/></div></a>)}</div>
  </div></section>;
}