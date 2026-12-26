import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Cog,
  Car,

  Code2,
  Eye,
  Github,
  Linkedin,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import portrait from "./assets/debarjun.jpeg";

const links = [
  { label: "About", href: "#about" },
  { label: "Selected work", href: "#work" },
  { label: "Toolkit", href: "#toolkit" },
];

type Project = {
  id: "trust" | "echosight" | "student" | "hostelfix" | "attendance" | "parking" | "blinkmorse";
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  live?: string;
  icon: LucideIcon;
  note?: string;
};

const projects: Project[] = [
  {
    id: "trust",
    number: "01",
    category: "AI · RESEARCH",
    title: "AITrustScore",
    description:
      "A claim-by-claim trust framework for AI-generated writing. It weighs evidence, source quality, agreement, contradictions, and certainty, then explains how each factor shaped the score.",
    tags: ["Explainable AI", "Evidence scoring", "React · FastAPI"],
    href: "https://github.com/debxarjun/AITrustScore",
    icon: ShieldCheck,
  },
  {
    id: "attendance",
    number: "02",
    category: "SMART ATTENDANCE · COMPUTER VISION",
    title: "VisageTrack",
    description:
      "A smart attendance platform combining face recognition with blink-based liveness checks, duplicate-safe daily records, analytics, and exportable reports.",
    tags: ["Next.js · FastAPI", "MediaPipe · OpenCV", "PostgreSQL"],
    href: "https://github.com/debxarjun/Smart-Attendance",
    icon: Users,
  },
  {
    id: "parking",
    number: "03",
    category: "SMART PARKING · FULL-STACK",
    title: "ParKing",
    description:
      "A role-based parking platform for live zone and slot management, entry-to-exit sessions, and automatic billing across customer and admin workspaces.",
    tags: ["React · Express", "MongoDB", "JWT · Parking sessions"],
    href: "https://github.com/debxarjun/smart-parking",
    icon: Car,
  },
  {
    id: "echosight",
    number: "04",
    category: "ACCESSIBILITY · COMPUTER VISION",
    title: "EchoSight",
    description:
      "An accessibility-first vision assistant concept that turns everyday visual information—from signs to packaging—into clearer, spoken guidance.",
    tags: ["Accessible design", "Vision AI", "Voice interface"],
    href: "https://github.com/debxarjun/echosight",
    live: "https://echosight-one.vercel.app/",
    icon: Eye,
  },
  {
    id: "hostelfix",
    number: "05",
    category: "FULL-STACK · LIVE DEMO",
    title: "HostelFix",
    description:
      "A hostel maintenance platform for students, wardens, and technicians, with a complete complaint lifecycle, deadline escalation, duplicate suggestions, and role-based workspaces.",
    tags: ["Flask · Python", "Role-based workflows", "SQLite · MySQL"],
    href: "https://github.com/debxarjun/hostelfix",
    live: "https://hostelfix-web-production.up.railway.app/",
    icon: Wrench,
  },
  {
    id: "blinkmorse",
    number: "06",
    category: "ACCESSIBILITY · COMPUTER VISION",
    title: "Blink Morse",
    description:
      "An assistive input prototype that reads short and long eye blinks through a webcam, maps them to Morse dots and dashes, and decodes them into text.",
    tags: ["Flask · OpenCV · dlib", "Blink-to-Morse", "Accessible input"],
    href: "https://github.com/debxarjun/morse-code-to-text",
    icon: Eye,
  },
  {
    id: "student",
    number: "07",
    category: "MACHINE LEARNING · DATA QUALITY",
    title: "Student Dropout Predictor",
    description:
      "On 4,424 records, this three-outcome model compares realistic first-semester features with a second-semester leakage upper bound—reporting the gap instead of hiding it.",
    tags: ["Random Forest", "Feature engineering", "Model evaluation"],
    href: "https://github.com/debxarjun/student-dropout-predictor",
    icon: BarChart3,
  },
];
function ProjectVisual({ id }: { id: Project["id"] }) {
  if (id === "trust") {
    return (
      <div className="trust-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
        <div className="trust-visual__top">
          <span className="mini-label">CLAIM REVIEW</span>
          <span className="mini-status"><span /> Evidence mapped</span>
        </div>
        <div className="trust-map">
          <div className="trust-node trust-node--claim"><span>01</span><b>Claim</b><small>Extracted</small></div>
          <div className="trust-connector"><i /><i /><i /></div>
          <div className="trust-node trust-node--evidence"><span>02</span><b>Evidence</b><small>Compared</small></div>
          <div className="trust-connector"><i /><i /><i /></div>
          <div className="trust-node trust-node--reason"><span>03</span><b>Reason</b><small>Explained</small></div>
        </div>
        <div className="trust-visual__bottom"><span>Evidence strength</span><div className="evidence-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div><span>Source agreement</span></div>
      </div>
    );
  }

  if (id === "echosight") {
    return (
      <div className="sight-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
        <div className="sight-lens"><Eye /><span /></div>
        <div className="sight-copy"><span className="mini-label">SCENE DESCRIPTION</span><b>Listen to what you see.</b><div className="sound-wave"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
        <div className="sight-language">EN <span>·</span> HI <span>·</span> BN</div>
      </div>
    );
  }

  if (id === "student") {
    return (
      <div className="model-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
        <div className="model-visual__head"><span className="mini-label">EARLY-WARNING MODEL</span><span className="model-pill">Random Forest</span></div>
        <div className="model-score"><div><strong>75.0<span>%</span></strong><b>Accuracy</b></div><div><strong>0.655</strong><b>Macro-F1</b></div><small>Random Forest · early-warning features</small></div>
        <div className="model-chart"><div className="model-axis"><span>FEATURES</span><span>OUTCOMES</span></div><div className="model-flow"><div><i /><i /><i /><i /></div><span className="flow-line" /><div className="outcome-nodes"><i /><i /><i /></div></div><div className="model-labels"><span>Academic signals</span><span>3 classes</span></div></div>
      </div>
    );
  }

  if (id === "attendance") {
    return (
      <div className="attendance-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
        <div className="attendance-visual__head"><span className="mini-label">VISAGETRACK / RECOGNITION</span><span className="attendance-live"><i /> LIVE</span></div>
        <div className="attendance-scan">
          <div className="attendance-face"><Eye /><i /></div>
          <div className="attendance-checks"><span>BLINK LIVENESS</span><b><i /></b><span>IDENTITY MATCH</span><b><i /></b></div>
        </div>
        <div className="attendance-visual__foot"><span>ONE RECORD · PER DAY</span><Users /></div>
      </div>
    );
  }

  if (id === "parking") {
    return (
      <div className="parking-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
        <div className="parking-visual__head"><span className="mini-label">PARKING ZONE 01</span><span className="parking-live"><i /> SLOT MAP</span></div>
        <div className="parking-deck">
          <div className="parking-spots">
            <span><i /></span><span className="parking-spots__taken"><i /></span><span><i /></span>
            <span className="parking-spots__taken"><i /></span><span><i /></span><span><i /></span>
          </div>
          <div className="parking-lane"><span>ENTRY</span><i /><Car /></div>
          <div className="parking-spots">
            <span className="parking-spots__taken"><i /></span><span><i /></span><span><i /></span>
            <span><i /></span><span className="parking-spots__taken"><i /></span><span><i /></span>
          </div>
        </div>
        <div className="parking-visual__foot"><span>ZONE → SLOT → SESSION → EXIT</span><Car /></div>
      </div>
    );
  }

  if (id === "blinkmorse") {
    return (
      <div className="morse-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
        <div className="morse-visual__head"><span className="mini-label">BLINK TO TEXT</span><span className="morse-ready"><i /> CAMERA READY</span></div>
        <div className="morse-stage">
          <div className="morse-eye"><Eye /></div>
          <div className="morse-signal"><span>SHORT / DOT</span><div><i /><i /><i /><i /><i /></div><small>· · ·　 — — —　 · · ·</small></div>
        </div>
        <div className="morse-output"><span>DECODED MESSAGE</span><b>SOS</b><small>WEB CAM → MORSE → TEXT</small></div>
      </div>
    );
  }

  return (
    <div className="hostel-visual" aria-hidden="true" data-reveal="up" data-reveal-delay="45">
      <div className="hostel-visual__head"><span className="mini-label">COMPLAINT WORKFLOW</span><span className="hostel-roles">3 role workspaces</span></div>
      <div className="hostel-flow"><div className="hostel-step"><span>01</span><b>Report</b><small>Student</small></div><i /><div className="hostel-step hostel-step--active"><span>02</span><b>Assign</b><small>Warden</small></div><i /><div className="hostel-step"><span>03</span><b>Resolve</b><small>Technician</small></div></div>
      <div className="hostel-visual__foot"><span>PRIORITY ESCALATION</span><span>STATUS · TRACKED</span></div>
    </div>
  );
}

function ParticlePortrait({ src, alt }: { src: string; alt: string }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [settled, setSettled] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!image || !canvas || !context) {
      setSettled(true);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSettled(true);
      return;
    }

    let frame = 0;
    let cancelled = false;

    const revealPhoto = () => setSettled(true);

    const assemblePortrait = () => {
      if (cancelled) return;

      const bounds = canvas.getBoundingClientRect();
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);

      if (!image.naturalWidth || width < 1 || height < 1) {
        revealPhoto();
        return;
      }

      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = width;
      sampleCanvas.height = height;
      const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });

      if (!sampleContext) {
        revealPhoto();
        return;
      }

      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const imageWidth = image.naturalWidth * scale;
      const imageHeight = image.naturalHeight * scale;
      sampleContext.drawImage(
        image,
        (width - imageWidth) * 0.5,
        (height - imageHeight) * 0.37,
        imageWidth,
        imageHeight,
      );

      const pixels = sampleContext.getImageData(0, 0, width, height).data;
      const particles: Array<{
        x: number;
        y: number;
        fromX: number;
        fromY: number;
        delay: number;
        color: string;
      }> = [];
      const spacing = width < 300 ? 5 : 6;

      for (let y = 2; y < height; y += spacing) {
        for (let x = 2; x < width; x += spacing) {
          const pixel = (y * width + x) * 4;
          if (pixels[pixel + 3] < 16) continue;

          particles.push({
            x,
            y,
            fromX: Math.random() * width * 2 - width * 0.5,
            fromY: Math.random() * height * 2 - height * 0.5,
            delay: Math.random() * 0.22,
            color: `rgb(${pixels[pixel]}, ${pixels[pixel + 1]}, ${pixels[pixel + 2]})`,
          });
        }
      }

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const start = performance.now();
      const duration = 2200;

      const draw = (now: number) => {
        if (cancelled) return;

        const progress = Math.min((now - start) / duration, 1);
        context.clearRect(0, 0, width, height);

        particles.forEach((particle) => {
          const localProgress = Math.max(0, Math.min(
            1,
            (progress - particle.delay) / (1 - particle.delay),
          ));
          const ease = 1 - Math.pow(1 - localProgress, 3);
          const x = particle.fromX + (particle.x - particle.fromX) * ease;
          const y = particle.fromY + (particle.y - particle.fromY) * ease;
          const size = 1.2 + ease * 1.1;

          context.fillStyle = particle.color;
          context.globalAlpha = 0.45 + localProgress * 0.55;
          context.fillRect(x, y, size, size);
        });

        context.globalAlpha = 1;

        if (progress < 1) {
          frame = window.requestAnimationFrame(draw);
        } else {
          revealPhoto();
        }
      };

      frame = window.requestAnimationFrame(draw);
    };

    if (image.complete) {
      if (image.naturalWidth) assemblePortrait();
      else revealPhoto();
    } else {
      image.addEventListener("load", assemblePortrait, { once: true });
      image.addEventListener("error", revealPhoto, { once: true });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      image.removeEventListener("load", assemblePortrait);
      image.removeEventListener("error", revealPhoto);
    };
  }, [src]);

  return (
    <div className={`portrait-frame ${settled ? "portrait-frame--settled" : "portrait-frame--forming"}`}>
      <img ref={imageRef} className="portrait-frame__image" src={src} alt={alt} fetchPriority="high" />
      <canvas ref={canvasRef} className="portrait-frame__particles" aria-hidden="true" />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateX = ((0.5 - y / bounds.height) * 5).toFixed(2);
    const rotateY = ((x / bounds.width - 0.5) * 5).toFixed(2);
    const style = event.currentTarget.style;

    style.setProperty("--card-rotate-x", `${rotateX}deg`);
    style.setProperty("--card-rotate-y", `${rotateY}deg`);
    style.setProperty("--pointer-x", `${x}px`);
    style.setProperty("--pointer-y", `${y}px`);
  };

  const resetPointer = (event: PointerEvent<HTMLElement>) => {
    const style = event.currentTarget.style;
    style.removeProperty("--card-rotate-x");
    style.removeProperty("--card-rotate-y");
    style.removeProperty("--pointer-x");
    style.removeProperty("--pointer-y");
  };

  return (
    <article
      id={`project-${project.id}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`Project ${project.number} of ${projects.length}: ${project.title}`}
      className={`project-card project-card--${project.id}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="project-card__top">
        <span className="project-card__number">{project.number} <i>—</i> {project.category}</span>
        <Icon className="project-card__icon" strokeWidth={1.7} aria-hidden="true" />
      </div>
      <ProjectVisual id={project.id} />
      <div className="project-card__body" data-reveal="up" data-reveal-delay="120">
        <div className="project-card__title-row">
          <h3>{project.title}</h3>
          <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`} className="project-card__link"><ArrowUpRight aria-hidden="true" /></a>
        </div>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Project topics">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {project.live && <a className="project-card__live" href={project.live} target="_blank" rel="noreferrer">View live demo <ArrowUpRight aria-hidden="true" /></a>}
        {project.note && <p className="project-card__note"><span />{project.note}</p>}
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const projectTrackRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const updateScrollMotion = () => {
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const heroProgress = reducedMotion ? 0 : Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);

      root.style.setProperty("--page-scroll-progress", String(progress));
      root.style.setProperty("--hero-backdrop-shift", `${-heroProgress * 22}px`);
      root.style.setProperty("--hero-portrait-shift", `${-heroProgress * 10}px`);
    };

    const scheduleScrollMotion = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScrollMotion();
      });
    };

    updateScrollMotion();
    window.addEventListener("scroll", scheduleScrollMotion, { passive: true });
    window.addEventListener("resize", scheduleScrollMotion);

    return () => {
      window.removeEventListener("scroll", scheduleScrollMotion);
      window.removeEventListener("resize", scheduleScrollMotion);
      if (frame) window.cancelAnimationFrame(frame);
      root.style.removeProperty("--page-scroll-progress");
      root.style.removeProperty("--hero-backdrop-shift");
      root.style.removeProperty("--hero-portrait-shift");
    };
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealImmediately = () => targets.forEach((target) => target.classList.add("is-visible"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealImmediately();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -44px 0px" });

    targets.forEach((target) => {
      const delay = Number.parseInt(target.dataset.revealDelay ?? "0", 10);
      target.style.setProperty("--reveal-delay", `${Number.isFinite(delay) ? delay : 0}ms`);
      target.classList.add("reveal-ready");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  const moveProject = (direction: -1 | 1) => {
    const track = projectTrackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project-card"));
    const nextIndex = Math.max(0, Math.min(cards.length - 1, activeProject + direction));
    const trackStyle = window.getComputedStyle(track);
    const trackStart =
      track.getBoundingClientRect().left +
      track.clientLeft +
      (Number.parseFloat(trackStyle.paddingLeft) || 0);
    const distance = cards[nextIndex].getBoundingClientRect().left - trackStart;

    track.scrollBy({
      left: distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    setActiveProject(nextIndex);
  };

  const updateActiveProject = (event: React.UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project-card"));
    if (!cards.length) return;

    const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    if (isAtEnd) {
      const lastIndex = cards.length - 1;
      setActiveProject((current) => current === lastIndex ? current : lastIndex);
      return;
    }

    const trackStyle = window.getComputedStyle(track);
    const trackStart =
      track.getBoundingClientRect().left +
      track.clientLeft +
      (Number.parseFloat(trackStyle.paddingLeft) || 0);
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackStart);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveProject((current) => current === nearestIndex ? current : nearestIndex);
  };

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="wordmark" aria-label="Debarjun Chatterjee, home">dc<span>.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight aria-hidden="true" /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">{links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight aria-hidden="true" /></a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Contact<ArrowUpRight aria-hidden="true" /></a></nav>}
      </header>

      <main id="main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> COMPUTER SCIENCE · AI / ML</p>
              <h1 id="hero-title">Making ideas<br />work in the <em>real world.</em></h1>
              <p className="hero-intro">I’m <strong>Debarjun Chatterjee</strong> — a CSE student at VIT Chennai, building thoughtful AI and full-stack experiences that make technology more useful to people.</p>
              <div className="hero-actions">
                <a className="button button--dark" href="#work"><span>Explore selected work</span><span className="button__arrow"><ArrowDown aria-hidden="true" /></span></a>
                <a className="text-link" href="#about">A little about me <ArrowRight aria-hidden="true" /></a>
              </div>
              <div className="hero-socials" aria-label="Social links">
                <a href="https://github.com/debxarjun" target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a>
                <a href="https://www.linkedin.com/in/debarjun-chatterjee/" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a>
                <a href="mailto:devchatterjee1707@gmail.com"><Mail aria-hidden="true" /> Email</a>
              </div>
            </div>

            <div className="hero-art" aria-label="Portrait of Debarjun Chatterjee">
              <div className="portrait-backdrop"><span>BUILT WITH CURIOSITY</span><Sparkles aria-hidden="true" /></div>
              <ParticlePortrait src={portrait} alt="Debarjun Chatterjee" />
              <div className="floating-note floating-note--top"><span className="note-symbol"><Cog aria-hidden="true" /></span><span><b>Thoughtful engineering</b><small>From idea to delivery</small></span></div>
              <div className="floating-note floating-note--bottom"><span className="note-symbol note-symbol--blue"><Code2 aria-hidden="true" /></span><span><b>Built end to end</b><small>Design · data · delivery</small></span></div>
              <span className="hero-index">DC / {new Date().getFullYear()}</span>
            </div>
          </div>
          <div className="container hero-footnote"><span>VIT CHENNAI · INDIA</span><span>AI / ML · PRODUCT ENGINEERING · CREATIVE CODE</span></div>
        </section>

        <section className="intro-strip" aria-label="Availability">
          <div className="container intro-strip__inner" data-reveal="up"><span className="availability-dot" /><p>Open to AI/ML internships, research, and good collaborations.</p><a href="#contact">Say hello <ArrowUpRight aria-hidden="true" /></a></div>
        </section>

        <section className="work-section section" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="section-heading section-heading--work" data-reveal="up">
              <div><p className="section-kicker"><span>01</span> SELECTED WORK</p><h2 id="work-title">Curiosity, put<br />to <em>work.</em></h2></div>
              <div className="section-heading__aside">
                <p>Projects at the intersection of AI, real-world problems, and people-first product design.</p>
                <a href="https://github.com/debxarjun?tab=repositories" target="_blank" rel="noreferrer">All repositories <ArrowUpRight aria-hidden="true" /></a>
                <div className="project-controls" role="group" aria-label="Featured project controls">
                  <span className="project-counter" role="status">
                    <b>{String(activeProject + 1).padStart(2, "0")}</b><i>/</i>{String(projects.length).padStart(2, "0")}
                  </span>
                  <span
                    className="project-progress"
                    role="progressbar"
                    aria-label="Project gallery progress"
                    aria-valuemin={1}
                    aria-valuemax={projects.length}
                    aria-valuenow={activeProject + 1}
                  ><span style={{ width: `${((activeProject + 1) / projects.length) * 100}%` }} /></span>
                  <button className="project-control project-control--previous" type="button" onClick={() => moveProject(-1)} disabled={activeProject === 0} aria-label="Previous project"><ArrowRight aria-hidden="true" /></button>
                  <button className="project-control project-control--next" type="button" onClick={() => moveProject(1)} disabled={activeProject === projects.length - 1} aria-label="Next project"><ArrowRight aria-hidden="true" /></button>
                </div>
              </div>
            </div>
            <div
              className="project-grid"
              ref={projectTrackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured projects"
              tabIndex={0}
              onScroll={updateActiveProject}
            >{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
          </div>
        </section>

        <section className="about-section section" id="about" aria-labelledby="about-title">
          <div className="container about-layout">
            <div className="about-aside" data-reveal="left"><p className="section-kicker"><span>02</span> A LITTLE ABOUT ME</p><div className="about-seal"><Sparkles aria-hidden="true" /><span>Curious by<br />default.</span></div></div>
            <div className="about-content" data-reveal="up"><h2 id="about-title">Good technology should feel <em>clear, useful,</em> and human.</h2><p>I’m studying Computer Science and Engineering with a focus on AI and Machine Learning at Vellore Institute of Technology, Chennai. I enjoy taking an idea from a question to a working interface—then asking whether the result is accurate, understandable, and genuinely helpful.</p><p>My recent work moves between explainable AI, computer vision, and machine learning evaluation. I’m especially interested in the details that make a system earn trust: good evidence, careful data, accessible interactions, and honest limits.</p><div className="about-facts"><div><span>01 / QUESTION</span><b>Start with the person</b></div><div><span>02 / BUILD</span><b>Connect the whole system</b></div><div><span>03 / CHECK</span><b>Make the limits visible</b></div></div></div>
          </div>
        </section>

        <section className="toolkit-section section" id="toolkit" aria-labelledby="toolkit-title">
          <div className="container toolkit-layout">
            <div data-reveal="up"><p className="section-kicker"><span>03</span> THE TOOLKIT</p><h2 id="toolkit-title">A toolkit for<br /><em>making things.</em></h2><p className="toolkit-summary">The tools change with the question. These are the areas I keep exploring and building with.</p></div>
            <div className="toolkit-list" data-reveal="up" data-reveal-delay="80">
              <a className="toolkit-row" data-reveal="left" data-reveal-delay="60" href="#project-trust" aria-label="View AITrustScore">
                <span className="toolkit-icon"><BrainCircuit aria-hidden="true" /></span>
                <div><span>AI & DATA</span><p>Python <i>·</i> NLP <i>·</i> Explainable AI <i>·</i> Model evaluation</p></div>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="toolkit-row" data-reveal="left" data-reveal-delay="60" href="#project-attendance" aria-label="View VisageTrack, a full-stack project">
                <span className="toolkit-icon"><Code2 aria-hidden="true" /></span>
                <div><span>PRODUCT ENGINEERING</span><p>TypeScript <i>·</i> React <i>·</i> Next.js <i>·</i> FastAPI</p></div>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="toolkit-row" data-reveal="left" data-reveal-delay="60" href="#project-echosight" aria-label="View EchoSight, an accessibility and computer vision project">
                <span className="toolkit-icon"><Eye aria-hidden="true" /></span>
                <div><span>INTERFACES & SYSTEMS</span><p>Computer vision <i>·</i> Accessibility <i>·</i> SQL <i>·</i> MongoDB</p></div>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-card">
            <div className="contact-card__art" aria-hidden="true" data-reveal="up"><span>LET’S MAKE</span><div className="contact-orbit"><Wrench aria-hidden="true" /><i /><i /></div><span>SOMETHING USEFUL</span></div>
            <div className="contact-card__content" data-reveal="up" data-reveal-delay="100"><p className="section-kicker"><span>04</span> YOUR MOVE</p><h2 id="contact-title">Have a good<br />problem to <em>solve?</em></h2><p>I’m always glad to hear about internships, research, and projects with a thoughtful challenge.</p><a className="button button--lime" href="mailto:devchatterjee1707@gmail.com">Start a conversation <ArrowUpRight aria-hidden="true" /></a><span className="contact-email">devchatterjee1707@gmail.com</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a href="#top" className="wordmark" aria-label="Back to top">dc<span>.</span></a><p>Made with curiosity, in Chennai.</p><div><a href="https://github.com/debxarjun" target="_blank" rel="noreferrer" aria-label="GitHub"><Github aria-hidden="true" /></a><a href="https://www.linkedin.com/in/debarjun-chatterjee/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin aria-hidden="true" /></a><a href="mailto:devchatterjee1707@gmail.com" aria-label="Email"><Mail aria-hidden="true" /></a></div><span>© {new Date().getFullYear()} DEBARJUN CHATTERJEE</span></div></footer>
    </div>
  );
}

