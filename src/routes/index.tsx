import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, Check, CheckCheck, Clock3, Factory, Instagram, MapPin, Menu, Ruler, ShieldCheck, Shirt, Sparkles, Star, Truck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { RotatingBanner } from "@/components/rotating-banner";
import { InstagramPreview } from "@/components/instagram-preview";
import { SizeChart } from "@/components/size-chart";
import { hasSizeChart } from "@/lib/size-chart";
import { categories, minimumOrder, quoteErrors, quoteMissingFields, quoteSchema, quoteUrl, productQuoteUrl, whatsappUrl } from "@/lib/quote";
import { contact, reviews } from "@/lib/company";
import { catalog, lookbook, type Product } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Águia Dourada | Uniformes Profissionais, Escolares e Eventos em São José, SC" },
    { name: "description", content: "Uniformes profissionais, escolares e para eventos com produção própria em São José, SC. Sua marca, nosso compromisso! Solicite seu orçamento pelo WhatsApp." },
    { property: "og:title", content: "Águia Dourada | Uniformes Profissionais, Escolares e Eventos" },
    { property: "og:description", content: "Sua marca, nosso compromisso! Roupas e uniformes personalizados em São José, SC. Peça seu orçamento pelo WhatsApp." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://aguiadouradauniformes.com.br/" },
    { property: "og:image", content: "https://aguiadouradauniformes.com.br/images/og-aguia-dourada.jpg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:locale", content: "pt_BR" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://aguiadouradauniformes.com.br/images/og-aguia-dourada.jpg" },
  ], links: [{ rel: "canonical", href: "https://aguiadouradauniformes.com.br/" }] }), component: Index,
});

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.8 11.6a8.8 8.8 0 0 1-13 7.8L3 20.7l1.3-4.6A8.8 8.8 0 1 1 20.8 11.6Z"/><path d="M8.2 7.5c.5-.4 1.2 1.2 1.4 1.7.1.4-.5.8-.6 1.1.4 1.2 1.5 2.3 2.9 2.9.4-.1.7-.9 1.1-.8.5.2 2.1.9 2.2 1.4.1.8-.8 1.5-1.6 1.5-2.4 0-6.7-3.4-6.7-5.7 0-.9.5-1.7 1.3-2.1Z"/></svg>;
}
function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#inicio" className={`brand${footer ? " brand-footer" : ""}`} aria-label="Águia Dourada — Início"><img src="/images/aguia-dourada-logo.png" width={675} height={450} className="brand-logo" alt="Águia Dourada — Confecção e Uniformes"/></a>;
}
const navItems = [{ id: "inicio", label: "Início" }, { id: "produtos", label: "Produtos" }, { id: "galeria", label: "Galeria" }, { id: "depoimentos", label: "Depoimentos" }];
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(catalog[0]?.name ?? "Camisetas");
  const current = catalog.find((category) => category.name === activeCategory) ?? catalog[0];
  const [form, setForm] = useState({ name: "", phone: "", category: [] as string[], quantity: "", coupon: "", notes: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const pending = quoteErrors(form);
  const ready = Object.keys(pending).length === 0;
  const missing = quoteMissingFields(form);
  function touch(key: string) { setTouched((previous) => (previous[key] ? previous : { ...previous, [key]: true })); }
  function fieldError(key: string) { return touched[key] ? pending[key] : undefined; }
  function selectCategory(category: string, product?: string) {
    setForm((previous) => ({ ...previous, category: previous.category.includes(category) ? previous.category : [...previous.category, category], notes: product && !previous.notes.includes(product) ? [previous.notes, `Produto de interesse: ${product}`].filter(Boolean).join("\n").slice(0, 1000) : previous.notes })); setSent(false);
    touch("category");
    document.getElementById("orcamento")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = quoteSchema.safeParse(form);
    if (!result.success) {
      setTouched({ name: true, phone: true, category: true, quantity: true, coupon: true, notes: true }); setSent(false); return;
    }
    window.open(quoteUrl(result.data), "_blank", "noopener,noreferrer"); setSent(true);
  }
  function change(key: Exclude<keyof typeof form, "category">, value: string) { setForm((previous) => ({ ...previous, [key]: value })); setSent(false); }
  if (!current) return null;
  return <>
    <header className="site-header"><div className="site-container flex h-full items-center justify-between gap-5"><Brand/><nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">{navItems.map((item) => <a key={item.id} className="nav-link" href={`#${item.id}`}>{item.label}</a>)}</nav><Button variant="whatsapp" asChild className="hidden h-10 px-5 text-sm md:inline-flex"><a href="#orcamento"><WhatsAppIcon/>Solicite Orçamento<ArrowRight/></a></Button><Button variant="ghost" size="icon" className="md:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</Button>{menuOpen && <nav className="mobile-nav" aria-label="Navegação móvel">{navItems.map((item) => <a className="nav-link" key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<Button variant="whatsapp" asChild><a href="#orcamento" onClick={() => setMenuOpen(false)}>Solicite Orçamento<ArrowRight/></a></Button></nav>}</div></header>
    <main>
      <section className="hero" id="inicio"><img src="/images/uniform-hero-official.webp" alt="Polos personalizados com bordado dourado e acabamento de qualidade" className="hero-image" fetchPriority="high"/><div className="site-container hero-content"><div className="eyebrow"><span className="eyebrow-line"/>Produção própria · São José, SC</div><h1>Uniformes Profissionais,<br className="hidden lg:block"/> Escolares e Eventos<span className="hero-tagline text-gold">Sua marca, nosso compromisso!</span></h1><p className="hero-description">Produção própria com tecidos de alta durabilidade, acabamento impecável e entrega ágil para empresas, escolas, eventos e equipes.</p><div className="hero-badge"><Check className="size-4"/>Pedidos a partir de {minimumOrder} unidades</div><Button variant="whatsapp" asChild className="hero-cta"><a href="#orcamento"><WhatsAppIcon/>Solicite Orçamento pelo WhatsApp<ArrowRight/></a></Button><div className="hero-footnote"><ShieldCheck className="size-3.5"/>Atendimento personalizado. Sem compromisso.</div><div className="hero-stamp"><Shirt className="size-8 text-gold"/><span>Qualidade que você sente.<br/><strong>Identidade que você veste.</strong></span></div></div></section>
      <section className="benefits" aria-label="Nossos diferenciais"><div className="site-container grid grid-cols-2 md:grid-cols-4">{[{ icon: Factory, title: "Produção Própria", subtitle: "Direto da nossa fábrica" }, { icon: Shirt, title: "Tecidos de Alta Qualidade", subtitle: "Algodão, PV e Dry Fit" }, { icon: Sparkles, title: "Personalização Profissional", subtitle: "Sua marca em cada detalhe" }, { icon: Truck, title: "Agilidade e Compromisso", subtitle: "Atendimento ágil e entrega no prazo" }].map(({ icon: Icon, title, subtitle }) => <div className="benefit" key={title}><Icon strokeWidth={1.4}/><div><strong>{title}</strong><span>{subtitle}</span></div></div>)}</div></section>
      <section className="section" id="produtos"><div className="site-container"><div className="flex flex-wrap items-end justify-between gap-5"><div><div className="eyebrow"><span className="eyebrow-line"/>Catálogo de produção própria</div><h2>Nossos produtos</h2><p className="section-intro">Escolha uma categoria e encontre a peça ideal para<br className="hidden sm:block"/> vestir sua equipe com conforto e identidade.</p></div><div className="flex flex-col items-start gap-3 pb-1 sm:items-end"><span className="min-order-note"><Check className="size-4"/>Pedidos a partir de {minimumOrder} unidades</span><a href="#orcamento" className="flex items-center gap-2 text-sm font-semibold">Pedir orçamento<ArrowDown className="size-4 text-gold"/></a></div></div>
        <div className="category-tabs" role="tablist" aria-label="Categorias de produtos">{catalog.map((category) => <button key={category.name} type="button" role="tab" id={`tab-${category.name}`} aria-selected={category.name === current.name} aria-controls="painel-produtos" className="category-tab" onClick={() => setActiveCategory(category.name)}><span>{category.name}</span><small>{category.products.length + category.alsoAvailable.length} modelos</small></button>)}</div>
        <div id="painel-produtos" role="tabpanel" aria-labelledby={`tab-${current.name}`} className="mt-8"><div className="mb-6 flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-2xl font-bold">{current.name}</h3><p className="text-sm text-muted-foreground">{current.tagline}</p></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{current.products.map((product) => <ProductCard key={`${product.name}-${product.detail}`} product={product} categoryName={current.name} onSelect={selectCategory} />)}</div>
          {current.alsoAvailable.length > 0 && <div className="also-available"><h4>Também disponível em {current.name.toLowerCase()}</h4><ul>{current.alsoAvailable.map((item) => <li key={item}><Check className="size-3.5 shrink-0 text-gold"/>{item}</li>)}</ul><Button variant="quote" className="mt-5 h-10 text-sm" onClick={() => selectCategory(current.name)}>Consultar outro modelo<ArrowRight/></Button></div>}
        </div>
        <aside className="kit-cta"><div><p className="kit-cta-title">Precisa vestir a empresa inteira?</p><p className="kit-cta-text">Montamos orçamentos de kits completos — camisetas, polos, calças, jalecos e mais — com a identidade da sua marca.</p></div><Button variant="outline" asChild className="h-10 shrink-0 text-sm"><a href={whatsappUrl("Olá, vim do site e gostaria de fazer um orçamento de kit completo de uniformes para minha empresa.")} target="_blank" rel="noopener noreferrer">Orçar kit completo<ArrowRight/></a></Button></aside>
        </div></section>
      <section className="section bg-secondary" id="galeria"><div className="site-container"><div><div className="eyebrow"><span className="eyebrow-line"/>Detalhes que fazem a diferença</div><h2>Qualidade em cada peça</h2><p className="section-intro">Peças produzidas pela Águia Dourada, vestidas no dia a dia.</p></div><RotatingBanner label="Fotos das peças" variant="photos" slides={lookbook.map((item) => <div key={item.alt} className="gallery-item"><img src={item.image} alt={item.alt} loading="lazy" className="gallery-photo object-top"/></div>)}/></div></section>
      <section className="section" id="como-funciona"><div className="site-container"><div className="eyebrow"><span className="eyebrow-line"/>Como funciona o pedido</div><h2>Dúvidas frequentes</h2><div className="faq-grid">{[
        { q: "Qual é o pedido mínimo?", a: `Produzimos a partir de ${minimumOrder} peças por pedido.` },
        { q: "Quais personalizações vocês fazem?", a: "Bordado, silk e sublimação — indicamos a melhor técnica para o tecido e para a sua arte." },
        { q: "Como recebo meu pedido?", a: "O prazo e a forma de entrega são combinados no orçamento, de acordo com a quantidade e a personalização escolhida." },
        { q: "Como faço o orçamento?", a: "Escolha as peças, preencha o formulário ou chame no WhatsApp. Atendemos direto da fábrica, sem compromisso." },
      ].map((item) => <div key={item.q} className="faq-item"><h3>{item.q}</h3><p>{item.a}</p></div>)}</div></div></section>
      <section className="section" id="depoimentos"><div className="site-container"><div className="text-center"><div className="eyebrow justify-center">Quem veste, recomenda</div><h2>A confiança dos nossos clientes</h2><p className="section-intro mx-auto">Histórias reais de quem já escolheu a Águia Dourada.</p></div><RotatingBanner label="Avaliações no Google" variant="reviews" interval={9000} slides={reviews.map((review) => <article key={review.name} className="review-banner-card"><div className="flex gap-1 text-gold" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-5 fill-current"/>)}</div><blockquote>“{review.text}”</blockquote><div className="flex items-center gap-3 border-t border-border pt-5"><img src={review.photo} alt={`Foto de perfil de ${review.name}`} width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-full border border-border object-cover"/><div className="min-w-0"><h3 className="text-base font-bold">{review.name}</h3><p className="mt-1 text-[13px] text-muted-foreground">Avaliação no Google</p></div><CheckCheck className="ml-auto size-4 shrink-0 text-gold"/></div></article>)}/></div></section>
      <InstagramPreview/>
      <section className="section quote-section" id="orcamento"><div className="site-container grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div><div className="eyebrow"><span className="eyebrow-line"/>Vamos vestir a sua ideia?</div><h2>Receba sua<br/>Cotação Rápida</h2><p className="section-intro">Conte o que você precisa. Nossa equipe prepara um orçamento personalizado para o seu projeto.</p><div className="mt-7"><div className="quote-point"><Check/>Atendimento direto com a fábrica</div><div className="quote-point"><Check/>Orientação sobre tecidos e personalização</div><div className="quote-point"><Check/>Orçamento sem compromisso</div></div><div className="mt-9 flex items-center gap-3 border-t border-border pt-6"><WhatsAppIcon className="size-8 text-primary"/><div><p className="text-[14px] text-muted-foreground">Prefere conversar agora?</p><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-1 block text-lg font-semibold">(48) 98837-4819</a></div></div></div><form onSubmit={submit} noValidate className="grid grid-cols-2 gap-x-5 gap-y-5"><div className="col-span-2"><label htmlFor="name" className="field-label">Nome / Empresa <span className="text-gold">*</span></label><input id="name" className="field" autoComplete="organization" placeholder="Como podemos chamar você ou sua empresa?" maxLength={100} value={form.name} onChange={(e) => change("name", e.target.value)} onBlur={() => touch("name")} aria-invalid={Boolean(fieldError('name'))} aria-describedby={fieldError('name') ? "name-error" : undefined}/>{fieldError('name') && <p id="name-error" className="field-error">{fieldError('name')}</p>}</div><div className="col-span-2 sm:col-span-1"><label htmlFor="phone" className="field-label">WhatsApp <span className="text-gold">*</span></label><input id="phone" type="tel" autoComplete="tel" className="field" placeholder="(48) 99999-9999" maxLength={22} value={form.phone} onChange={(e) => change("phone", e.target.value)} onBlur={() => touch("phone")} aria-invalid={Boolean(fieldError('phone'))} aria-describedby={fieldError('phone') ? "phone-error" : undefined}/>{fieldError('phone') && <p id="phone-error" className="field-error">{fieldError('phone')}</p>}</div><div className="col-span-2 sm:col-span-1"><label htmlFor="quantity" className="field-label">Quantidade Estimada <span className="text-gold">*</span></label><input id="quantity" type="number" inputMode="numeric" min={minimumOrder} max={100000} step={1} className="field" placeholder={`Mínimo de ${minimumOrder} peças`} value={form.quantity} onChange={(e) => change("quantity", e.target.value)} onBlur={() => touch("quantity")} aria-invalid={Boolean(fieldError('quantity'))} aria-describedby={fieldError('quantity') ? "quantity-error quantity-hint" : "quantity-hint"}/>{fieldError('quantity') && <p id="quantity-error" className="field-error">{fieldError('quantity')}</p>}<p id="quantity-hint" className="mt-2 text-[13px] text-muted-foreground">Pedido mínimo: {minimumOrder} unidades.</p></div><fieldset className="col-span-2 min-w-0" aria-describedby={fieldError('category') ? "category-error" : undefined}><legend className="field-label">Tipo de Peça <span className="text-gold">*</span></legend><div className="grid gap-x-5 gap-y-3 rounded-md border border-border bg-background p-4 sm:grid-cols-2">{categories.map((category, index) => <label key={category} htmlFor={`quote-category-${index}`} className="flex cursor-pointer items-center gap-3 text-sm leading-5"><Checkbox id={`quote-category-${index}`} checked={form.category.includes(category)} aria-invalid={Boolean(fieldError('category'))} onCheckedChange={(checked) => { setForm((previous) => ({ ...previous, category: checked === true ? [...new Set([...previous.category, category])] : previous.category.filter((value) => value !== category) })); setSent(false); touch("category"); }}/><span>{category}</span></label>)}</div>{fieldError('category') && <p id="category-error" className="field-error">{fieldError('category')}</p>}</fieldset><div className="col-span-2"><label htmlFor="coupon" className="field-label">Cupom de desconto <span className="font-normal text-muted-foreground">(opcional)</span></label><input id="coupon" className="field" autoComplete="off" placeholder="Digite seu cupom, se tiver" maxLength={50} value={form.coupon} onChange={(e) => change("coupon", e.target.value)} onBlur={() => touch("coupon")} aria-invalid={Boolean(fieldError('coupon'))} aria-describedby={fieldError('coupon') ? "coupon-error" : undefined}/>{fieldError('coupon') && <p id="coupon-error" className="field-error">{fieldError('coupon')}</p>}<p className="mt-2 text-[13px] text-muted-foreground">O cupom será conferido pela nossa equipe no atendimento.</p></div><div className="col-span-2"><label htmlFor="notes" className="field-label">Observações <span className="font-normal text-muted-foreground">(opcional)</span></label><textarea id="notes" className="field" placeholder="Conte sobre cores, estampa, bordado ou prazo desejado..." maxLength={1000} value={form.notes} onChange={(e) => change("notes", e.target.value)} onBlur={() => touch("notes")}/>{fieldError('notes') && <p className="field-error">{fieldError('notes')}</p>}</div>{!ready && <p id="quote-required-note" className="quote-required col-span-2">Faltam dados obrigatórios: {missing.join(", ")}.</p>}<Button type="submit" variant="whatsapp" disabled={!ready} aria-describedby={ready ? undefined : "quote-required-note"} className="col-span-2 h-auto min-h-12 whitespace-normal px-4 py-3 text-sm"><WhatsAppIcon/>Enviar Solicitação no WhatsApp<ArrowRight/></Button><p className="col-span-2 text-center text-[13px] text-muted-foreground">Seus dados serão enviados apenas na conversa pelo WhatsApp.</p>{sent && <p role="status" className="col-span-2 text-center text-sm">Sua solicitação está pronta. Confirme o envio na conversa do WhatsApp. <a className="font-semibold underline" href={quoteUrl(form)} target="_blank" rel="noopener noreferrer">Abrir novamente</a></p>}</form></div></section>
    </main>
    <footer className="footer"><div className="site-container"><div className="grid gap-9 pb-10 md:grid-cols-[1.15fr_1fr_1.2fr]"><div><Brand footer/><p className="mt-5 max-w-72 text-sm leading-6">Roupas e uniformes personalizados.<br/>Qualidade, identidade e cuidado em cada costura.</p><p className="mt-4 flex items-center gap-2 text-sm"><MapPin className="size-4 text-gold"/>São José · Santa Catarina</p></div><div><h3 className="mb-5 text-sm font-bold">Contato</h3><div className="footer-contact"><p className="flex items-start gap-2"><MapPin className="size-4 shrink-0 text-gold"/><span>{contact.address}<br/>{contact.city}</span></p><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><WhatsAppIcon className="size-4"/>{contact.phone}</a><a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Instagram className="size-4"/>{contact.instagram}</a>{contact.hours.map((hour) => <p key={hour} className="flex items-center gap-2"><Clock3 className="size-4 text-gold"/>{hour}</p>)}</div></div><div><h3 className="mb-5 text-sm font-bold">Localização</h3><iframe className="footer-map" title="Mapa de localização da Águia Dourada em São José, SC" src={contact.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm">Ver no Google Maps<ArrowRight className="size-3.5 text-gold"/></a></div></div><div className="footer-bottom flex flex-wrap justify-between gap-3 border-t border-hero-muted/20 py-5 text-[13px] text-hero-muted"><span>© 2026 Águia Dourada Confecções e Uniformes. Todos os direitos reservados.</span><span>Feito com cuidado. Do tecido à entrega.</span></div></div></footer>
    <Button variant="whatsapp" asChild className="floating-whatsapp" title="Conversar pelo WhatsApp"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"><WhatsAppIcon className="size-7"/></a></Button>
  </>;
}

function ProductCard({ product, categoryName, onSelect }: { product: Product; categoryName: string; onSelect: (category: string, full: string) => void }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [sizes, setSizes] = useState(false);
  const full = `${product.name} · ${product.detail}`;
  const active = product.photos[index] ?? product.photos[0] ?? "";
  const showsSizeChart = hasSizeChart(product.name);
  return (
    <article className="product-card flex flex-col">
      <div className="product-media">
        <button type="button" className="product-zoom" onClick={() => setZoom(true)} aria-label={`Ampliar foto de ${full}`}><img src={active} alt={full} className="product-photo" loading="lazy"/></button>
        <Dialog open={zoom} onOpenChange={setZoom}><DialogContent className="max-w-4xl p-2 sm:p-3"><DialogTitle className="sr-only">{full}</DialogTitle><DialogDescription className="sr-only">Foto ampliada do produto</DialogDescription><img src={active} alt={full} className="max-h-[85vh] w-full rounded-md object-contain"/></DialogContent></Dialog>
        {product.photos.length > 1 && <>
          <span className="product-count">{product.photos.length} fotos</span>
          <div className="product-dots" role="group" aria-label="Escolher foto">
            {product.photos.map((src, i) => <button key={i} type="button" className="product-dot" aria-label={`Foto ${i + 1} de ${product.photos.length}`} aria-current={i === index} onClick={() => setIndex(i)}/>)}
          </div>
        </>}
      </div>
      <div className="product-copy flex flex-1 flex-col">
        <h3>{product.name} <span className="product-fabric">{product.detail}</span></h3>
        {product.description && <p>{product.description}</p>}
        {showsSizeChart && <Button variant="outline" size="sm" className="mt-4 h-9 w-full justify-center gap-2 text-sm" onClick={() => setSizes(true)}><Ruler className="size-4"/>Ver medidas<ArrowRight/></Button>}
        <Dialog open={sizes} onOpenChange={setSizes}><DialogContent className="size-chart-dialog max-h-[90vh] overflow-y-auto sm:max-w-3xl"><DialogTitle className="sr-only">Medidas de {full}</DialogTitle><DialogDescription className="sr-only">Tabela de medidas da camiseta unissex manga curta, em centímetros</DialogDescription><SizeChart/></DialogContent></Dialog>
        <Button variant="quote" asChild className="mt-auto h-10 w-full justify-between text-sm"><a href={productQuoteUrl(full)} target="_blank" rel="noopener noreferrer" onClick={() => onSelect(categoryName, full)} aria-label={`Solicitar orçamento de ${full} pelo WhatsApp`}>Solicite Orçamento<ArrowRight/></a></Button>
      </div>
    </article>
  );
}
