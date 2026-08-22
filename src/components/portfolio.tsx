"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import CaseFile, { DeveloperOpsCaseFile, ResearchCaseFile } from "@/components/case-file";
import { currentlyBuilding, navItems, projects, skillGroups, thinkingSteps, type Project } from "@/data/portfolio";

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

function usePortfolioMotion() {
  const [activeSection, setActiveSection] = useState("about");
  const [count, setCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });
    revealElements.forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { threshold: [0.15, 0.4, 0.7], rootMargin: "-18% 0px -55%" });
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const dsa = document.getElementById("dsa");
    if (prefersReducedMotion) {
      frame = requestAnimationFrame(() => setCount(200));
    } else if (dsa) {
      const startCount = () => {
        const started = performance.now();
        const animateCount = (now: number) => {
          const progress = Math.min((now - started) / 1000, 1);
          setCount(Math.round(200 * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(animateCount);
        };
        frame = requestAnimationFrame(animateCount);
      };
      const countObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          startCount();
          countObserver.disconnect();
        }
      }, { threshold: 0.35 });
      countObserver.observe(dsa);
    }

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return { activeSection, count, isScrolled };
}

function ProjectCard({ project }: { project: Project }) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--rotate-x", `${((event.clientY - bounds.top) / bounds.height - 0.5) * -4}deg`);
    card.style.setProperty("--rotate-y", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 4}deg`);
    card.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
  };

  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  const openCaseFile = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!project.caseId) return;
    event.preventDefault();
    window.history.pushState(null, "", `#${project.caseId}`);
    window.dispatchEvent(new CustomEvent("open-case-file", { detail: project.caseId }));
    document.getElementById(project.caseId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <article className="project-card" data-reveal="up" onMouseMove={handleMouseMove} onMouseLeave={resetTilt}>
      <div className="project-card-top"><span className="project-number">{project.number}</span><span className="status">{project.status}</span></div>
      <div className="project-card-content"><h3>{project.name}</h3><p className="project-summary">{project.summary}</p><div className="project-detail"><span>Problem</span><p>{project.problem}</p></div><div className="technology-row">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
      <div className="card-actions">{!project.linksDisabled && <><a href={project.caseId ? `#${project.caseId}` : "#contact"} onClick={openCaseFile}>View case file <Arrow /></a>{project.github && <a href={project.github} target={project.github.startsWith("http") ? "_blank" : undefined} rel={project.github.startsWith("http") ? "noreferrer" : undefined}>GitHub <Arrow /></a>}{project.liveDemo && <a href={project.liveDemo} target={project.liveDemo.startsWith("http") ? "_blank" : undefined} rel={project.liveDemo.startsWith("http") ? "noreferrer" : undefined}>Live demo <Arrow /></a>}</>}</div>
    </article>
  );
}

function HeroSystemVisual() {
  return <div className="system-visual" data-reveal="scale" aria-label="System thinking visualization: data becomes systems, systems become AI, and AI creates insight"><div className="system-visual-label"><span>SYS / 001</span><span>Signal to insight</span></div><div className="system-track">{["DATA", "SYSTEMS", "AI", "INSIGHT"].map((concept, index) => <div className="system-node-wrap" key={concept}><div className="system-node"><span className="system-node-index">0{index + 1}</span><strong>{concept}</strong></div>{index < 3 && <span className="system-connector" aria-hidden="true"><i /></span>}</div>)}</div><p className="system-caption">Observe / structure / reason / understand</p></div>;
}

export default function Portfolio() {
  const { activeSection, count, isScrolled } = usePortfolioMotion();
  const heroRef = useRef<HTMLElement>(null);
  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    if (!heroRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroRef.current.style.setProperty("--pointer-x", `${(event.clientX / window.innerWidth - 0.5) * 14}px`);
    heroRef.current.style.setProperty("--pointer-y", `${(event.clientY / window.innerHeight - 0.5) * 10}px`);
  };

  return (
    <main>
      <nav className={`site-nav ${isScrolled ? "is-scrolled" : ""}`} aria-label="Primary navigation"><a className="wordmark" href="#top">MTP<span>.</span></a><div className="nav-links">{navItems.map((item) => <a className={activeSection === item.id ? "is-active" : ""} href={`#${item.id}`} key={item.id}>{item.label}</a>)}</div><a className="nav-status" href="#contact"><span /> Open to the next problem</a></nav>
      <section className="hero" id="top" ref={heroRef} onMouseMove={handleHeroMove}><div className="hero-kicker"><span className="live-dot" /> COMPUTER SCIENCE / 2025</div><div className="hero-content"><p className="eyebrow" data-reveal="up">WHO AM I?</p><h1 data-reveal="up">Manyam<br /><em>Thulasi</em> Prakash<span className="period">.</span></h1><p className="hero-role" data-reveal="up">AI ENGINEER / SOFTWARE ENGINEER</p><div className="hero-foot" data-reveal="up"><p className="hero-statement">I build systems.<br /><span>I investigate problems.</span></p><p className="hero-intro">Computer Science and Engineering graduate building toward AI Engineering.</p></div></div><HeroSystemVisual /><div className="hero-actions" data-reveal="up"><a className="button button-solid" href="#work">View projects <Arrow /></a><a className="button button-outline" href="https://github.com/manyamthulasiprakashh-bit" target="_blank" rel="noreferrer">GitHub <Arrow /></a><a className="button button-outline" href="https://www.linkedin.com/in/thulasi-manyam-644413394/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div><div className="scroll-note"><span>Scroll to investigate</span><span className="scroll-line" /></div></section>
      <section className="section who-section" id="about"><SectionLabel number="01">The subject</SectionLabel><div className="who-grid" data-reveal="up"><h2>A builder at the <span>edge of the map.</span></h2><div className="who-copy"><p>I&apos;m Manyam Thulasi Prakash, a Computer Science and Engineering graduate from the class of 2025.</p><p>I&apos;m building toward AI Engineering through software: learning how to frame problems, design systems, and turn ideas into tools that can be understood and improved.</p><p className="muted">This portfolio is a record of that process, not a list of claims.</p></div></div></section>
      <section className="section work-section" id="work"><SectionLabel number="02">Selected work</SectionLabel><div className="story-transition" data-reveal="up"><span>WHO AM I?</span><i aria-hidden="true">↓</i><strong>WHAT I BUILD.</strong></div><div className="section-heading" data-reveal="up"><h2>Things I&apos;ve<br /><span>investigated.</span></h2><p>Projects are proof of thinking. These are the systems, tools, and experiments I&apos;m using to turn questions into working software.</p></div><div className="project-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div></section>
      <section className="section skills-section" id="engineering"><SectionLabel number="03">The toolkit</SectionLabel><div className="skills-layout" data-reveal="up"><div><h2>Engineering<br /><span>in practice.</span></h2><p className="section-note">A working set of tools and ideas, organized around the kind of problems I want to solve.</p></div><div className="skill-list">{skillGroups.map((group, index) => <div className="skill-group" key={group.name}><div className="skill-item"><span>0{index + 1}</span><strong>{group.name}</strong><Arrow /></div><div className="skill-group-items">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></div></section>
      <section className="section cases-section" id="cases"><SectionLabel number="04">Evidence room</SectionLabel><div className="section-heading" data-reveal="up"><h2>Case<br /><span>files.</span></h2><p>Engineering proof lives in the question, the reasoning, and the decisions that remain honest about what is known.</p></div><div className="case-list"><CaseFile Arrow={Arrow} /><DeveloperOpsCaseFile Arrow={Arrow} /><ResearchCaseFile Arrow={Arrow} /></div></section>
      <section className="section thinking-section" id="thinking"><SectionLabel number="05">Engineering reasoning</SectionLabel><div className="thinking-layout" data-reveal="up"><div><h2>How I<br /><span>think.</span></h2><p className="section-note">A repeatable loop for moving from observation to a better next version.</p></div><div className="thinking-flow">{thinkingSteps.map((step, index) => <div className="thinking-step" key={step}><span>0{index + 1}</span><strong>{step}</strong>{index < thinkingSteps.length - 1 && <i aria-hidden="true">↓</i>}</div>)}</div></div></section>
      <section className="section dsa-section" id="dsa"><SectionLabel number="06">Problem solving</SectionLabel><div className="dsa-layout" data-reveal="up"><div><p className="dsa-count">{count}<span>+</span></p><p className="dsa-label">LeetCode problems</p><a className="text-link" href="#contact">LeetCode profile <Arrow /></a></div><div className="dsa-copy"><h2>Practice makes the<br /><span>thinking sharper.</span></h2><p>Algorithms and data structures are part of how I train my problem-solving instincts. I practice breaking a problem down, testing assumptions, and looking for the simplest reliable approach.</p></div></div></section>
      <section className="section learning-section" id="building"><SectionLabel number="07">Open tabs</SectionLabel><div className="learning-grid" data-reveal="up"><h2>Currently<br /><span>building.</span></h2><div className="learning-list">{currentlyBuilding.map((item, index) => <div key={item.label}><span>0{index + 1}</span><strong>{item.label}</strong><p>{item.detail}</p></div>)}</div></div></section>
      <section className="contact-section" id="contact"><div className="contact-inner"><SectionLabel number="08">Close the file</SectionLabel><h2 data-reveal="up">Have a problem<br /><em>worth investigating?</em></h2><a className="contact-link" href="mailto:manyamthulasiprakashh@gmail.com">manyamthulasiprakashh@gmail.com <Arrow /></a><div className="contact-footer"><span>Manyam Thulasi Prakash / AI Engineer / Software Engineer</span><div className="contact-socials"><a href="https://github.com/manyamthulasiprakashh-bit" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/thulasi-manyam-644413394/" target="_blank" rel="noreferrer">LinkedIn</a></div></div></div></section>
    </main>
  );
}
