"use client";
import { useEffect, useState } from "react";
import { siteUrl } from "@/config/site";
import { linkTarget } from "@/lib/offer";

// Móvil: cuando la fiesta destacada sale de la pantalla, una barra pequeña abajo
// mantiene a mano el botón de la ventaja. Se esconde al volver arriba y al llegar al final.
export function StickyOffer({ title, offer, cta, url, watch, end }: {
  title: string; offer: string; cta: string; url: string; watch: string; end: string;
}) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const top = document.querySelector(watch);
    const bottom = document.querySelector(end);
    if (!top || !("IntersectionObserver" in window)) return;
    let topVisible = true, endVisible = false;
    const update = () => setShow(!topVisible && !endVisible);
    const o1 = new IntersectionObserver(([e]) => { topVisible = e.isIntersecting || e.boundingClientRect.top > 0; update(); });
    const o2 = new IntersectionObserver(([e]) => { endVisible = e.isIntersecting; update(); });
    o1.observe(top);
    if (bottom) o2.observe(bottom);
    return () => { o1.disconnect(); o2.disconnect(); };
  }, [watch, end]);
  return (
    <div className={`sticky-offer${show ? " on" : ""}`} aria-hidden={!show} inert={!show}>
      <div className="sticky-offer-text">
        <b>{title}</b>
        <span>{offer}</span>
      </div>
      <a className="btn invite" href={url} {...linkTarget(url, siteUrl())}>{cta}</a>
    </div>
  );
}
