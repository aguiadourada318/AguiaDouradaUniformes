import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export function RotatingBanner({ label, slides, variant, interval = 7000 }: { label: string; slides: ReactNode[]; variant: "photos" | "reviews"; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const onChange = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (!playing || hovering || slides.length < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [playing, hovering, slides.length, interval]);
  function select(next: number) {
    setPlaying(false);
    setIndex((next + slides.length) % slides.length);
  }
  if (!slides.length) return null;
  return <div className={`rotating-banner rotating-banner-${variant}`} role="region" aria-roledescription="carrossel" aria-label={label} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
    <div className="banner-slides" aria-live={playing ? "off" : "polite"}>
      {slides.map((slide, position) => {
        const offset = (position - index + slides.length) % slides.length;
        return <div key={position} className={`banner-slide banner-offset-${offset}`} role="group" aria-roledescription="slide" aria-label={`${position + 1} de ${slides.length}`} style={{ order: offset }}>{slide}</div>;
      })}
    </div>
    <div className="banner-controls">
      <button type="button" className="banner-arrow" aria-label={`Anterior — ${label}`} onClick={() => select(index - 1)}><ChevronLeft size={20}/></button>
      <div className="banner-dots" aria-label={`Escolher item — ${label}`}>{slides.map((_, position) => <button key={position} type="button" aria-label={`Mostrar item ${position + 1} — ${label}`} aria-current={index === position ? "true" : undefined} onClick={() => select(position)} />)}</div>
      <button type="button" className="banner-arrow" aria-label={`Próximo — ${label}`} onClick={() => select(index + 1)}><ChevronRight size={20}/></button>
      <button type="button" className="banner-play" onClick={() => setPlaying((current) => !current)}>{playing ? <Pause size={16}/> : <Play size={16}/>}<span>{playing ? "Pausar" : "Reproduzir"}</span><span className="sr-only"> — {label}</span></button>
    </div>
  </div>;
}