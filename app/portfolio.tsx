"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const projects = [
  { title: "The Silent City", type: "Feature Film", year: "2026", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=85" },
  { title: "After Midnight", type: "Commercial", year: "2025", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85" },
  { title: "House of Light", type: "Music Video", year: "2025", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85" },
  { title: "The Long Room", type: "Series", year: "2024", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85" },
  { title: "Field Notes", type: "Production Stills", year: "2024", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1600&q=85" },
  { title: "Built Worlds", type: "Set Design", year: "2023", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1600&q=85" },
];

function ThreeBackdrop() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mount.current) return;
    const host = mount.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.z = 6;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);
    const material = new THREE.MeshBasicMaterial({ color: 0xb3a58f, wireframe: true, transparent: true, opacity: 0.12 });
    for (let i = 0; i < 7; i++) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.55, 0.04), material);
      frame.position.set((i - 3) * 0.62, (i % 2 ? 0.35 : -0.25), -i * 0.38);
      frame.rotation.y = -0.28 + i * 0.085;
      frame.rotation.z = (i - 3) * 0.018;
      group.add(frame);
    }
    let raf = 0;
    const pointer = { x: 0, y: 0 };
    const move = (e: PointerEvent) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; };
    const resize = () => { camera.aspect = host.clientWidth / host.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(host.clientWidth, host.clientHeight); };
    const tick = () => { group.rotation.y += (pointer.x * 0.16 - group.rotation.y) * 0.025; group.rotation.x += (-pointer.y * 0.08 - group.rotation.x) * 0.025; renderer.render(scene, camera); raf = requestAnimationFrame(tick); };
    addEventListener("pointermove", move); addEventListener("resize", resize); tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); removeEventListener("resize", resize); renderer.dispose(); host.removeChild(renderer.domElement); };
  }, []);
  return <div className="three-backdrop" ref={mount} aria-hidden="true" />;
}

export function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [showreel, setShowreel] = useState(false);
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Home"><span>STUDIO</span><small>PRODUCTION DESIGN</small></a>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation"><span>{menu ? "CLOSE" : "MENU"}</span><i /></button>
        <nav className={menu ? "nav open" : "nav"} aria-label="Main navigation">
          <div className="nav-row has-sub">
            <button onClick={() => setWorkOpen(!workOpen)} aria-expanded={workOpen}>01 &nbsp; Work <b>{workOpen ? "−" : "+"}</b></button>
            <div className={workOpen ? "submenu visible" : "submenu"}>
              <a href="#work">Feature Films</a><a href="#work">Commercials</a><a href="#work">Music Videos</a><a href="#work">Series</a><a href="#work">Sets & Installations</a>
            </div>
          </div>
          <a className="nav-row" href="#gallery">02 &nbsp; Gallery</a>
          <a className="nav-row" href="#about">03 &nbsp; Profile</a>
          <a className="nav-row" href="#contact">04 &nbsp; Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <ThreeBackdrop />
        <div className="eyebrow">Production designer · Art director · World builder</div>
        <h1><span>IMAGINED</span><span>WORLDS,</span><em>MADE REAL.</em></h1>
        <button className="reel" onClick={() => setShowreel(true)}><i>▶</i><span>Play showreel<small>02:14 · Full screen</small></span></button>
        <div className="hero-foot"><span>Film · Commercial · Music</span><a href="#work">Selected work ↓</a></div>
      </section>

      <section className="intro" id="about">
        <p className="section-tag">01 / Practice</p>
        <p className="manifesto">Building cinematic environments from the first sketch to the final frame—through research, spatial storytelling and exacting craft.</p>
        <div className="services"><span>Production Design</span><span>Art Direction</span><span>Set Design</span><span>Concept Development</span><span>Location & Styling</span></div>
      </section>

      <section className="work" id="work">
        <div className="section-head"><p className="section-tag">02 / Selected work</p><p>2023—2026</p></div>
        <div className="project-grid" id="gallery">
          {projects.map((project, i) => <article className={i === 0 || i === 3 ? "project wide" : "project"} key={project.title}>
            <div className="project-image"><img src={project.image} alt={`${project.title} project still`} loading={i > 1 ? "lazy" : "eager"} /><span>0{i + 1}</span></div>
            <div className="project-meta"><h2>{project.title}</h2><p>{project.type} · {project.year}</p></div>
          </article>)}
        </div>
      </section>

      <section className="contact" id="contact"><p className="section-tag">03 / Contact</p><h2>Have a world<br />to build?</h2><a href="mailto:studio@example.com">studio@example.com ↗</a><div className="footer-line"><span>Instagram</span><span>IMDb</span><span>© 2026</span></div></section>

      {showreel && <div className="modal" role="dialog" aria-modal="true" aria-label="Showreel"><button onClick={() => setShowreel(false)} aria-label="Close showreel">Close ×</button><div className="video-placeholder"><span>SHOWREEL</span><p>Your YouTube video will appear here.</p><small>Send the link to replace this placeholder.</small></div></div>}
    </main>
  );
}
