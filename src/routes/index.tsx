import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { ArrowDown, ArrowUpRight, Camera, Clapperboard, Facebook, FileDown, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import studio from "@/assets/editing-studio.jpg";
import newAboutPortrait from "@/assets/about-faris-badge.png.asset.json";
import heroPortrait from "@/assets/about-portrait-chest-up.png.asset.json";
import premiere from "@/assets/software-premiere.svg.asset.json";
import photoshop from "@/assets/software-photoshop.svg.asset.json";
import afterEffects from "@/assets/software-after-effects.svg.asset.json";
import lightroom from "@/assets/software-lightroom.png.asset.json";
import resolve from "@/assets/software-resolve.png.asset.json";
import capcut from "@/assets/software-capcut.svg.asset.json";
import alightMotion from "@/assets/software-alight-motion.svg.asset.json";
import carFilm from "@/assets/fim_1_of_car.mp4.asset.json";
import newFilm from "@/assets/1113-compatible.mp4.asset.json";


export const Route = createFileRoute("/")({
  component: Index,
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Faris Rahman AP — Filmmaker, Video Editor & Photographer" },
      {
        name: "description",
        content:
          "Cinematic portfolio of Faris Rahman: film editing, photography stills and color grading work.",
      },
      { property: "og:title", content: "Faris Rahman AP — Filmmaker, Video Editor & Photographer" },
      {
        property: "og:description",
        content:
          "Cinematic portfolio of Faris Rahman: film editing, photography stills and color grading work.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://editbyfarisrahman.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://editbyfarisrahman.lovable.app/" }],
  }),
});

/* ---------- MEDIA ---------- */
// Small media ships inside the site (public/media) so any static host
// (Vercel, Netlify, ...) serves it. The three largest videos exceed the
// repository file limit, so they stream from the Lovable CDN instead.
const ASSET_HOST = "https://id-preview--f18c1145-efcc-4ab6-afba-3c42b1b480e6.lovable.app";
const CDN = `${ASSET_HOST}/__l5e/assets-v1`;
const HERO_VIDEO_SRC = `${CDN}/925b57d9-b977-43ab-8f12-a86478ed9759/For_Portfolio.mp4`;
const SECOND_HERO_VIDEO_SRC = `${CDN}/3e354364-dc40-4d76-ac10-13d8af64b57c/0922_1.mp4`;
const NEW_FILM_SRC = `${ASSET_HOST}${newFilm.url}`;
const WORKS_VIDEO_1006_SRC = `${CDN}/1e484aff-e292-4f31-a18a-86a9a2832fa9/1006.mp4`;
const WORKS_VIDEO_1006_1_SRC = "/media/1006_1.mp4";
const CAR_FILM_SRC = `${ASSET_HOST}${carFilm.url}`;
// The résumé PDF (14 MB) exceeds the repo limit, so it streams from the CDN.
const RESUME_SRC = `${CDN}/4a018a97-474b-4204-bfa2-fea38ab0bf58/Faris_Rahman_AP_resume.pdf`;

const media = (name: string) => `/media/${name}`;

const PHOTOS = [
  { title: "Lantern at Dusk", src: media("gallery-lantern.jpg"), alt: "Hanging lantern silhouetted against a mountain sunset" },
  { title: "Ridges on Fire", src: media("gallery-mountain-sunset.jpg"), alt: "Layered mountain landscape beneath a dramatic sunset sky" },
  { title: "The Inner Dome", src: media("gallery-dome-ceiling.jpg"), alt: "Symmetrical ornamental dome and ceiling viewed from below" },
  { title: "Hall of Columns", src: media("gallery-mosque-interior.jpg"), alt: "Grand mosque interior with decorated columns and dome" },
  { title: "Mosaic Light", src: media("gallery-hanging-lamp.jpg"), alt: "Mosaic hanging lamp beneath an ornate dome" },
  { title: "Mist Over Tea", src: media("gallery-misty-tea-hills.jpg"), alt: "Misty green tea plantation rolling across the hills" },
  { title: "Gate of Humayun", src: media("gallery-humayun-tomb.jpg"), alt: "Humayun's Tomb entrance beneath a clear blue sky" },
  { title: "Under the Arch", src: media("gallery-india-gate.jpg"), alt: "India Gate framed by a broad cloud-filled sky" },
  { title: "Marble Elegy", src: media("gallery-taj-mahal.jpg"), alt: "Taj Mahal framed by trees and gardens" },
  { title: "Glass Evening", src: media("gallery-modern-architecture.jpg"), alt: "Modern angular building reflecting an evening sky" },
  { title: "After the Rain", src: media("gallery-forest-road.jpg"), alt: "Rain-soaked forest road with reflections in muddy puddles" },
  { title: "Palms and Thunder", src: media("gallery-cloudy-building.jpg"), alt: "Palm-framed building beneath a dramatic cloudy sky" },
  { title: "Last Boat Home", src: media("gallery-sunset-boat.jpg"), alt: "Fishing boat crossing the water beneath a hazy sunset" },
  { title: "Stone and Tide", src: media("gallery-shore-rocks.jpg"), alt: "Sea washing between moss-covered boulders on the beach" },
  { title: "Shell on Sand", src: media("gallery-beach-shell.jpg"), alt: "Seashell resting on sand beside the ocean" },
  { title: "Held by the Sea", src: media("gallery-shell-in-hand.jpg"), alt: "Seashell held against a coastal shoreline" },
  { title: "Hilltop Sentinels", src: media("gallery-tea-hill-trees.jpg"), alt: "Cluster of trees on a sunlit tea plantation hill" },
  { title: "Morning Valley", src: media("gallery-tea-valley.jpg"), alt: "Rolling tea fields and distant mountains in morning light" },
  { title: "Pink Wings", src: media("gallery-butterfly-display.jpg"), alt: "Pink butterfly display inside a shopping gallery" },
  { title: "Storm Breaks", src: media("gallery-stormy-mountain.jpg"), alt: "Storm clouds breaking over a mountain valley at sunset" },
];

const COLOR_GRADES = [
  {
    raw: media("raw-style-2.jpg"),
    graded: media("graded-style-2.jpg"),
    alt: "Mountain swing overlooking misty hills",
    orientation: "portrait",
  },
  {
    raw: media("raw-style-3.jpg"),
    graded: media("graded-style-3.jpg"),
    alt: "Illuminated observation wheel at dusk",
    orientation: "portrait",
  },
  {
    raw: media("raw-hilltop-trees.jpg"),
    graded: media("graded-style-4.jpg"),
    alt: "Tea plantation and hilltop trees",
    orientation: "portrait",
  },
  {
    raw: media("raw-tea-valley.jpg"),
    graded: media("graded-style-5.jpg"),
    alt: "Tea-covered hills beneath mountain peaks",
    orientation: "landscape",
  },
  {
    raw: media("raw-car-plantation.jpg"),
    graded: media("graded-style-6.jpg"),
    alt: "Car beside a mountain tea plantation",
    orientation: "portrait",
  },
] as const;
/* ------------------------------------------------ */

function Whatsapp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#software", label: "Tools" },
  { href: "#clubs", label: "Clubs" },
  { href: "#photos", label: "Photos" },
  { href: "#works", label: "Works" },
  { href: "#color-grading", label: "Color Grading" },
  { href: "#quotes", label: "Quotes" },
  { href: "#contact", label: "Contact" },
];

const CONNECT = [
  { label: "YouTube", href: "https://www.youtube.com/@farisrahmanap", icon: Youtube },
  { label: "Facebook", href: "https://www.facebook.com/faris.rahman.ap/", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com/faris_rahman_ap", icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/919037228774", icon: Whatsapp },
];


function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setShown(true);
      },
      { threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, className: shown ? "reveal is-visible" : "reveal" };
}

function usePortfolioMotion() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>(
      ".section-title, .eyebrow, .featured-card, .work-card, .photo-card, .compare, .service-row, .membership-card, .bio-name, .bio-role, .bio-context > div, #about figure, #about .resume-link, .quote-mark, .quote-line, .quote-sub, .home-hero-content > *, .hero-name-line, .hero-portrait-stage, .software-mark",
    );
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const showAll = () => {
      observer?.disconnect();
      items.forEach((item) => item.setAttribute("data-entered", "true"));
    };
    items.forEach((item) => item.classList.add("motion-item"));
    if (preference.matches || !("IntersectionObserver" in window)) {
      showAll();
    } else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-entered", "true");
          observer?.unobserve(entry.target);
        });
      }, { threshold: 0.04, rootMargin: "0px 0px -24px 0px" });
      items.forEach((item) => observer?.observe(item));
    }
    preference.addEventListener("change", showAll);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", showAll);
    };
  }, []);
  return ref;
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <nav className="portfolio-nav mx-auto max-w-[1440px] px-5 py-4">
        <a href="#home" className="brand-link min-w-0 text-xs font-semibold uppercase">
          <span className="brand-dot" aria-hidden="true" />Faris Rahman AP
        </a>
        <ul className="nav-scroll flex min-w-0 max-w-full items-center gap-5 text-[10px] uppercase">
          {NAV.map((n) => (
            <li key={n.href} className="shrink-0">
              <a href={n.href} className="nav-link text-muted-foreground">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="website-link text-xs text-muted-foreground" href="https://editbyfarisrahman.vercel.app" target="_blank" rel="noreferrer"><ArrowUpRight className="h-4 w-4 shrink-0" />editbyfarisrahman.vercel.app</a>
      </nav>
    </header>
  );
}

/* ---------- WORKS SHOWN AS SEPARATE PLAYERS BELOW THE HERO ---------- */
const WORKS = [
  { src: NEW_FILM_SRC, orientation: "landscape", title: "Film 01", category: "Video Editing" },
  { src: SECOND_HERO_VIDEO_SRC, orientation: "landscape", title: "Film 02", category: "Video Editing · Color Grading" },
  { src: HERO_VIDEO_SRC, orientation: "portrait", title: "Film 03", category: "Video Editing · Color Grading" },
  { src: WORKS_VIDEO_1006_SRC, orientation: "portrait", title: "Film 04", category: "Video Editing" },
  { src: WORKS_VIDEO_1006_1_SRC, orientation: "portrait", title: "Film 05", category: "Video Editing" },
  { src: CAR_FILM_SRC, orientation: "landscape", title: "Film 06", category: "Video Editing" },
] as const;

const SERVICES = [
  ["Feature Film & Short-Form Editing", "Story-first cuts with deliberate pacing, from long-form narratives to vertical reels."],
  ["Cinematic Color Grading", "Mood-driven grades in DaVinci Resolve that give every frame a consistent emotional tone."],
  ["Photography & Visual Storytelling", "Travel, landscape and portrait stills composed around light and atmosphere."],
  ["Motion Design & Visual Finishing", "Titles, transitions and polish in After Effects to complete the final picture."],
  ["Creative Direction", "Shaping the look, rhythm and feel of a project from first idea to final export."],
] as const;

const SOFTWARE_TOOLS = [
  { name: "Adobe Premiere Pro", icon: premiere },
  { name: "Adobe After Effects", icon: afterEffects },
  { name: "Adobe Photoshop", icon: photoshop },
  { name: "Adobe Lightroom", icon: lightroom },
  { name: "DaVinci Resolve", icon: resolve },
  { name: "CapCut", icon: capcut },
  { name: "Alight Motion", icon: alightMotion },
] as const;

function Lines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l} className={`split-line ${className}`}>
          <span style={{ transitionDelay: `${i * 110}ms` }}>{l}</span>
        </span>
      ))}
    </>
  );
}

function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <>
      <section id="home" className={`home-hero relative isolate overflow-hidden bg-background px-5 ${ready ? "is-visible" : ""}`}>
        <div className="home-hero-grid mx-auto w-full max-w-6xl">
          <div className="home-hero-content relative z-10">
            <p className="eyebrow">Visual storyteller · Digital creative</p>
            <p className="hero-kicker mt-5">Video editor <span>—</span> photographer <span>—</span> color grader</p>
            <h1 className="hero-name mt-6" aria-label="Faris Rahman A P">
              <span className="hero-name-line">Faris</span>
              <span className="hero-name-line">Rahman <span className="text-accent-red">AP</span></span>
            </h1>
            <p className="hero-education mt-5 text-xs text-muted-foreground uppercase">Mechanical Engineering · Second Year · T.K.M. College of Engineering</p>
            <p className="hero-tagline mt-5">Shoot. Edit. Grade.</p>
            <p className="hero-intro mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">I capture moments, craft stories and turn ideas into visuals that feel alive.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="cinematic" size="lg"><a href="#works"><ArrowUpRight />View My Works</a></Button>
              <Button asChild variant="outline" size="lg"><a href="#contact">Contact Me</a></Button>
            </div>
            <a href="#software" className="hero-tool-cue mt-8 inline-flex items-center gap-3 text-[10px] tracking-[0.25em] text-foreground uppercase">
              <span className="hero-tool-cue-line" aria-hidden="true" />
              The tools behind the frame
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <figure className="hero-portrait-stage motion-item">
            <span className="hero-portrait-glow" aria-hidden="true" />
            <span className="hero-portrait-frame" aria-hidden="true" />
            <img src={`${ASSET_HOST}${heroPortrait.url}`} alt="Faris Rahman in a light green shirt" className="hero-portrait" fetchPriority="high" />
            <figcaption>Faris Rahman A P <span>·</span> Kerala, India</figcaption>
          </figure>
        </div>
        <div className="hero-bottom-rail mx-auto max-w-6xl">
          <span>Mechanical Engineering · T.K.M. College of Engineering</span>
          <a href="#featured">Explore the portfolio <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" /></a>
        </div>
      </section>
      <section id="featured" className="featured-section bg-background">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0"><p className="eyebrow">A study in light and place</p><h2 className="section-title featured-heading mt-3">Frames from <span className="text-accent-red">the field</span></h2></div>
          <a href="#photos" aria-label="Explore photography" className="text-muted-foreground"><ArrowDown className="h-6 w-6" /></a>
        </div>
        <div className="featured-grid mt-6">
          {PHOTOS.filter((_, index) => [5, 8, 2].includes(index)).map((photo, index) => <a href="#photos" key={photo.src} className={`featured-card featured-card-${index + 1}`}><img src={photo.src} alt={photo.alt} loading="lazy" /><span className="featured-caption"><span className="featured-caption-copy"><span className="block text-[10px] tracking-[0.3em] text-accent-red uppercase">Photography · {String(index + 1).padStart(2, "0")}</span><span className="mt-2 block text-sm font-semibold uppercase">{photo.title}</span></span><ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></span></a>)}
        </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({ index, title, sub }: { index?: string; title: string; sub: string }) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="section-title">
        {index ? <span className="mr-4 align-top text-xs font-medium tracking-[0.3em] text-accent-red">{index}</span> : null}
        {title}
      </h2>
      <p className="max-w-sm text-sm text-muted-foreground">{sub}</p>
    </div>
  );
}

function Services() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section id="services" ref={reveal.ref} className={`${reveal.className} service-section bg-background px-5 py-28 sm:py-40`}>
      <div className="mx-auto max-w-6xl">
        <SectionHead index="04" title="What I Do" sub="A complete visual pipeline — from the shoot to the final grade." />
        <ol>
          {SERVICES.map(([name, desc], i) => (
            <li key={name} className="service-row stagger" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="text-xs tracking-[0.3em] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="service-name">{name}</h3>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">{desc}</p>
              </div>
              <span className="service-arrow" aria-hidden="true">→</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Works() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section id="works" ref={reveal.ref} className={`${reveal.className} bg-background px-5 py-28 sm:py-40`}>
      <div className="mx-auto max-w-6xl">
        <SectionHead index="06" title="Works" sub="Selected films — press play and turn the sound on." />
        <div className="works-editorial-grid mt-14">
          {WORKS.map((work, index) => (
            <figure key={work.src} className={`work-card work-card-${index + 1} stagger min-w-0`} style={{ transitionDelay: `${index * 100}ms` }}>
              <div className={`work-frame${work.orientation === "portrait" ? " work-frame-portrait" : ""}`}>
                <video
                  src={`${work.src}#t=0.5`}
                  className="work-video"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={work.title}
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 p-5">
                <span>
                  <span className="block text-[10px] tracking-[0.35em] text-accent-red uppercase">{work.category}</span>
                  <span className="mt-2 block text-lg font-bold tracking-tight uppercase">{work.title}</span>
                </span>
                <span className="text-xs tracking-[0.3em] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Photos() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section id="photos" ref={reveal.ref} className={`${reveal.className} bg-background px-5 py-28 sm:py-40`}>
      <div className="mx-auto max-w-6xl">
        <SectionHead index="05" title="Photos" sub="Selected stills — travel, architecture and available-light work." />
        <div className="masonry mt-14">
          {PHOTOS.map((p, i) => (
            <figure key={p.src} className="photo-card stagger" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
              <figcaption className="photo-caption">
                <span className="text-[10px] tracking-[0.3em] text-accent-red">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-semibold tracking-wide uppercase">{p.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function GradeComparison({
  raw,
  graded,
  alt,
  orientation,
}: (typeof COLOR_GRADES)[number]) {
  const [value, setValue] = useState(55);

  return (
    <figure className={`compare stagger ${orientation === "landscape" ? "compare-landscape" : "compare-portrait"}`}>
      <img src={raw} alt={`RAW — ${alt}`} loading="lazy" className="compare-img raw" />
      <img
        src={graded}
        alt={`Color graded — ${alt}`}
        loading="lazy"
        className="compare-img graded"
        style={{ clipPath: `inset(0 0 0 ${value}%)` }}
      />
      <span className="compare-line" style={{ left: `${value}%` }} aria-hidden="true" />
      <span className="badge left-4 sm:left-6">Raw</span>
      <span className="badge right-4 sm:right-6">Graded</span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={`Compare RAW and graded versions of ${alt}`}
        onChange={(e) => setValue(Number(e.target.value))}
        className="compare-range"
      />
    </figure>
  );
}

function ColorGrading() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section
      id="color-grading"
      ref={reveal.ref}
      className={`${reveal.className} bg-background px-5 pb-32 sm:pb-44`}
    >
      <div className="mx-auto max-w-6xl">
        <SectionHead index="07" title="Color Grading" sub="Drag to compare the untouched capture with the final cinematic grade." />

        <div className="grade-grid mt-14">
          {COLOR_GRADES.map((comparison) => (
            <GradeComparison key={comparison.raw} {...comparison} />
          ))}
        </div>
      </div>
    </section>
  );
}

const BIO = {
  name: "Faris Rahman A P",
  roles: ["Video Editor", "Photographer", "Color Grader", "Cinematographer"],
  background:
    "Mechanical Engineering student at T.K.M. College of Engineering, Kollam, Kerala.",
  involvement: "Contributes to the media wing of the Civil Service Aspirants Club.",
};

function About() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section
      id="about"
      ref={reveal.ref}
      className={`${reveal.className} bg-background px-5 py-28 sm:py-40`}
    >
      <div className="mx-auto max-w-6xl">
        <SectionHead index="01" title="About" sub="A visual practice shaped by photography, filmmaking and post-production." />
        <div className="mt-12 grid gap-12 sm:mt-16 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
          <figure className="about-portrait-figure mx-auto w-full max-w-[20rem]">
            <div className="about-portrait-frame overflow-hidden border border-border/60">
              <img
                src={`${ASSET_HOST}${newAboutPortrait.url}`}
                alt="Circular red-and-white Faris Rahman portrait badge with editing software icons"
                loading="lazy"
                className="about-portrait"
              />
            </div>
            <figcaption className="mt-6 text-center text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
              Faris Rahman
            </figcaption>
          </figure>
          <div>
            <p className="bio-name">{BIO.name}</p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              {BIO.roles.map((role) => (
                <li key={role} className="bio-role">
                  {role}
                </li>
              ))}
            </ul>
            <div className="bio-context mt-16 sm:mt-24">
              <div>
                <p className="bio-label">Background</p>
                <p className="bio-text mt-4">{BIO.background}</p>
              </div>
              <div>
                <p className="bio-label">Involvement</p>
                <p className="bio-text mt-4">{BIO.involvement}</p>
              </div>
            </div>
            <p className="bio-label mt-10">Connect</p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {CONNECT.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noreferrer" className="connect-link">
                    <c.icon className="h-4 w-4" aria-hidden="true" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={RESUME_SRC}
              target="_blank"
              rel="noreferrer"
              download="Faris_Rahman_AP_Resume.pdf"
              className="resume-link mt-10"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Résumé (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SoftwareShowcase() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section id="software" ref={reveal.ref} className={`${reveal.className} software-section relative overflow-hidden bg-card px-5 py-24 sm:py-32`}>
      <div className="software-section-rule" aria-hidden="true" />
      <div className="mx-auto max-w-6xl">
        <SectionHead index="02" title="Tools behind the frame" sub="The software I use across the edit, grade and final image." />
        <ul className="software-stage mt-12 sm:mt-16" aria-label="Creative software">
          {SOFTWARE_TOOLS.map((tool, index) => (
            <li key={tool.name} className={`software-mark${tool.name === "Alight Motion" ? " software-mark-alight" : ""}`} style={{ transitionDelay: `${index * 75}ms` }}>
              <div className="software-mark-art">
                <img src={`${ASSET_HOST}${tool.icon.url}`} alt="" loading="lazy" decoding="async" />
              </div>
              <span className="software-mark-name">{tool.name}</span>
              <span className="software-mark-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Clubs() {
  const clubs = [
    { name: "TKM Photography Club (TPC)", role: "Member", icon: Camera },
    { name: "Film and Drama Club (FD Club)", role: "Core Member", icon: Clapperboard },
    { name: "Civil Service Aspirants Club (CSAC)", role: "Media Member", icon: Clapperboard },
  ];
  return (
    <section id="clubs" className="clubs-section bg-background px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead index="03" title="Clubs & Memberships" sub="Creative communities and collaborative craft." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map(({ name, role, icon: Icon }) => (
            <li key={name} className="membership-card motion-item flex min-w-0 items-center gap-5 border-y border-border bg-background px-2 py-5 sm:px-5 sm:py-7">
              <Icon className="h-6 w-6 shrink-0 text-accent-red" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold uppercase">{name}</h3>
                <p className="mt-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">{role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


// Craft-focused statements shown over the editing-studio backdrop.
const MOTIVATION = [
  "Every frame carries a feeling — my work is to make you feel it.",
  "Great edits aren't watched. They're felt.",
  "Light sets the mood. Color tells the truth. Rhythm tells the story.",
] as const;

function Words() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section
      id="quotes"
      ref={reveal.ref}
      className={`${reveal.className} relative overflow-hidden bg-background`}
    >
      <img src={studio} alt="" aria-hidden="true" loading="lazy" className="studio-background" />
      <div className="quotes-shade" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-28 sm:py-40">
        <SectionHead index="08" title="On the craft" sub="The mindset behind the work." />
        <figure className="mt-14">
          <span className="quote-mark text-accent-red" aria-hidden="true">“</span>
          <blockquote className="quote-line mt-4 max-w-4xl">{MOTIVATION[0]}</blockquote>
        </figure>
        <div className="mt-16 grid gap-6 min-[640px]:grid-cols-3">
          {MOTIVATION.slice(1).map((line, i) => (
            <p key={line} className="quote-sub stagger" style={{ transitionDelay: `${i * 120}ms` }}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  const motionRef = usePortfolioMotion();
  return (
    <div ref={motionRef} className="portfolio-page min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <SoftwareShowcase />
        <Clubs />
        <Services />
        <Photos />
        <Works />
        <ColorGrading />
        <Words />
      </main>
      <footer id="contact" className="border-t border-border/60 px-5 py-16 text-center">
        <p className="eyebrow">Contact</p>
        <h2 className="section-title mt-4 mb-8">Let's create <span className="text-accent-red">something real.</span></h2>
        <ul className="mb-6 flex justify-center gap-8">
          {CONNECT.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                aria-label={c.label}
                className="connect-link"
              >
                <c.icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{c.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
          © {new Date().getFullYear()} Faris Rahman
        </p>
      </footer>
    </div>
  );
}

