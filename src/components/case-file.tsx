"use client";

import { useEffect, useState, type ReactNode } from "react";
import { aiDetails, caseArchitecture, caseInvestigation, classificationDetails, currentImplementation, dataFlow, engineeringDecisions, explanationDetails, implementationFiles, limitations, nextInvestigation, trendScoreDetails, velocityDetails } from "@/data/portfolio";

type CaseFileProps = { Arrow: () => ReactNode };

const caseNav = [
  { label: "Question", id: "case-question" },
  { label: "Problem", id: "case-problem" },
  { label: "Investigation", id: "case-investigation" },
  { label: "Architecture", id: "case-architecture" },
  { label: "AI", id: "case-ai" },
  { label: "Decisions", id: "case-decisions" },
  { label: "Result", id: "case-result" },
  { label: "Lessons", id: "case-lessons" },
];

export default function CaseFile({ Arrow }: CaseFileProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("case-question");
  const [selectedInvestigation, setSelectedInvestigation] = useState(0);
  const [selectedArchitecture, setSelectedArchitecture] = useState(0);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#case-001") setExpanded(true);
    };
    const openFromEvent = (event: Event) => {
      if ((event as CustomEvent<string>).detail === "case-001") setExpanded(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("open-case-file", openFromEvent);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("open-case-file", openFromEvent);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const sections = caseNav.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: "-24% 0px -62%", threshold: [0.15, 0.5, 0.9] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [expanded]);

  const closeCase = () => {
    setExpanded(false);
    window.history.replaceState(null, "", "#cases");
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
    window.setTimeout(() => document.getElementById("cases")?.scrollIntoView({ behavior: "smooth", block: "start" }), delay);
  };

  return (
    <article className={`case-file ${expanded ? "is-expanded" : ""}`} id="case-001">
      <header className="case-heading"><span className="case-index">CASE 001</span><h3>YouTube Trend<br className="desktop-break" /> Intelligence Platform</h3><span className="case-accent" /></header>
      <div className="case-status"><span>Status</span><strong>IN FOCUS</strong><p>A system for studying what is gaining momentum, and why.</p></div>
      <div className="case-question case-preview-question"><span>The question</span><p>How can we identify emerging YouTube trends<br className="desktop-break" /> and understand why they are gaining attention?</p></div>
      <div className="case-file-body" id="case-001-content">
        <div className="case-progress" aria-label="Case study progress"><div className="case-progress-track"><span style={{ width: `${((caseNav.findIndex((item) => item.id === activeSection) + 1) / caseNav.length) * 100}%` }} /></div><span>{String(caseNav.findIndex((item) => item.id === activeSection) + 1).padStart(2, "0")} / {String(caseNav.length).padStart(2, "0")}</span></div>
        <nav className="case-local-nav" aria-label="Case study sections">{caseNav.map((item) => <a className={activeSection === item.id ? "is-active" : ""} href={`#${item.id}`} key={item.id}>{item.label}</a>)}</nav>
        <section className="case-study-section" id="case-question"><div className="case-section-heading"><span>01 / The question</span><p>Start with the question before reaching for the implementation.</p></div><p className="case-statement">How can we identify emerging YouTube trends and understand why they are gaining attention?</p></section>
        <section className="case-study-section" id="case-problem"><div className="case-section-heading"><span>02 / The problem</span><p>Current project information, kept concise and editable.</p></div><p className="case-statement">Signal is buried inside a fast-moving stream of videos, titles and categories.</p></section>
        <section className="case-study-section" id="case-investigation"><div className="case-section-heading"><span>03 / The investigation</span><p>Select a stage to inspect the verified pipeline.</p></div><div className="case-steps case-investigation-flow">{caseInvestigation.map((step, index) => <button className={`case-step ${selectedInvestigation === index ? "is-selected" : ""}`} type="button" key={step.label} onClick={() => setSelectedInvestigation(index)}><span>0{index + 1}</span><strong>{step.label}</strong><p>{step.detail}</p></button>)}</div><div className="case-focus-note"><span>Selected stage</span><strong>{caseInvestigation[selectedInvestigation].label}</strong><p>{caseInvestigation[selectedInvestigation].detail}</p></div></section>
        <section className="case-study-section" id="case-architecture"><div className="case-section-heading"><span>04 / The architecture</span><p>Click a node to inspect the actual pipeline stage.</p></div><div className="case-architecture">{caseArchitecture.map((step, index) => <button className={`architecture-node ${selectedArchitecture === index ? "is-selected" : ""}`} type="button" key={step.label} onClick={() => setSelectedArchitecture(index)}><span>0{index + 1}</span><strong>{step.label}</strong><p>{step.detail}</p>{index < caseArchitecture.length - 1 && <i aria-hidden="true">↓</i>}</button>)}</div><div className="case-focus-note"><span>Selected node</span><strong>{caseArchitecture[selectedArchitecture].label}</strong><p>{caseArchitecture[selectedArchitecture].detail}</p></div></section>
        <section className="case-study-section" id="case-implementation"><div className="case-section-heading"><span>05 / The implementation</span><p>Known technologies, formulas, and output files from the repository.</p></div><div className="implementation-grid"><div><span>Technology</span><strong>Python / Pandas / APIs / Data Visualization</strong></div><div><span>Ingestion</span><strong>YouTube Data API v3 / mostPopular / region IN / max 50</strong></div><div><span>Processing</span><strong>Raw JSON → json_normalize() → CSV → cleaning</strong></div><div><span>Clean fields</span><strong>video_id / title / channel / published_at / views / likes / comments</strong></div></div><div className="case-section-heading"><span>Data flow</span><p>Files produced by the implemented pipeline.</p></div><div className="data-flow">{dataFlow.map((item, index) => <div className="data-flow-node" key={item}><span>0{index + 1}</span><strong>{item}</strong>{index < dataFlow.length - 1 && <i aria-hidden="true">↓</i>}</div>)}</div><div className="case-section-heading"><span>Trend score</span><p>Weighted trend scoring is transparent and deterministic.</p></div><div className="case-detail-grid">{trendScoreDetails.map((item) => <section className="case-detail-card" key={item.label}><span>{item.label}</span><h4>{item.label === "Weighted trend score" ? "views × 0.60 + likes × 0.25 + comments × 0.15" : item.label}</h4><p>{item.detail}</p></section>)}</div><div className="case-section-heading"><span>Trend velocity</span><p>Velocity is intended to surface current momentum, not only large absolute view counts.</p></div><div className="case-detail-grid">{velocityDetails.map((item) => <section className="case-detail-card" key={item.label}><span>{item.label}</span><h4>{item.label}</h4><p>{item.detail}</p></section>)}</div><div className="case-section-heading"><span>Trend classification</span><p>Rule-based classification against average velocity, not a trained classifier.</p></div><div className="classification-grid">{classificationDetails.map((item) => <div className="classification-card" key={item.label}><strong>{item.label}</strong><p>{item.detail}</p></div>)}</div><div className="case-section-heading"><span>Trend explanation</span><p>Heuristic rules turn signals into human-readable reasons.</p></div><div className="explanation-flow">{explanationDetails.map((item, index) => <div className="explanation-node" key={item.label}><span>0{index + 1}</span><strong>{item.label}</strong><p>{item.detail}</p>{index < explanationDetails.length - 1 && <i aria-hidden="true">↓</i>}</div>)}</div></section>
        <section className="case-study-section" id="case-ai"><div className="case-section-heading"><span>06 / Gemini AI</span><p>Gemini converts structured trend signals into human-readable analysis.</p></div><div className="ai-model-strip"><span>google.genai</span><strong>gemini-3.6-flash</strong><span>GEMINI_API_KEY</span></div><div className="case-detail-grid case-ai-grid">{aiDetails.map((item) => <section className="case-detail-card" key={item.label}><span>{item.label}</span><h4>{item.label === "Guardrail" ? "No invented facts" : item.label}</h4><p>{item.detail}</p></section>)}</div><div className="ai-flow"><strong>Structured YouTube metrics</strong><i aria-hidden="true">↓</i><strong>Gemini prompt</strong><i aria-hidden="true">↓</i><strong>Gemini analysis</strong><i aria-hidden="true">↓</i><strong>Human-readable trend intelligence</strong></div></section>
        <section className="case-study-section" id="case-decisions"><div className="case-section-heading"><span>07 / Engineering decisions</span><p>Decisions supported by the repository structure and code.</p></div><div className="decision-grid">{engineeringDecisions.map((item) => <section className="decision-card" key={item.number}><span>Decision {item.number}</span><h4>{item.decision}</h4><p><strong>Why:</strong> {item.why}</p><p><strong>Trade-off:</strong> {item.tradeOff}</p></section>)}</div></section>
        <section className="case-study-section" id="case-challenges"><div className="case-section-heading"><span>08 / Current limitations</span><p>Constraints evident from the current implementation.</p></div><ul className="evidence-list">{limitations.map((item) => <li key={item}>{item}</li>)}</ul><div className="case-section-heading"><span>Next investigation</span><p>Future work, not existing functionality.</p></div><ul className="evidence-list future-list">{nextInvestigation.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="case-study-section" id="case-result"><div className="case-section-heading"><span>09 / Results</span><p>No measured results are available in the repository information.</p></div><p className="case-statement case-result">Results will be added after evaluation.</p><div className="case-section-heading"><span>Current implementation</span><p>What the repository currently implements.</p></div><ul className="evidence-list">{currentImplementation.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="case-study-section" id="case-lessons"><div className="case-section-heading"><span>10 / What I learned</span><p>Personal reflection fields remain editable.</p></div><div className="case-detail-grid"><section className="case-detail-card is-placeholder"><span>What I learned</span><h4>[editable]</h4><p>Write the personal lesson here.</p></section><section className="case-detail-card is-placeholder"><span>What I would change</span><h4>[editable]</h4><p>Write the next improvement here.</p></section><section className="case-detail-card is-placeholder"><span>What I would build next</span><h4>[editable]</h4><p>Write the next direction here.</p></section></div><div className="case-section-heading"><span>Implementation map</span><p>Repository files behind the pipeline.</p></div><div className="implementation-map">{implementationFiles.map((file) => <div className="implementation-file" key={file.path}><code>{file.path}</code><span>{file.purpose}</span></div>)}</div></section>
        <div className="case-section-heading"><span>Project links</span><p>The repository link is live; other destinations are not available yet.</p></div><div className="case-actions"><a className="button button-solid" href="https://github.com/manyamthulasiprakashh-bit/youtube-trend-intelligence" target="_blank" rel="noreferrer">GitHub <Arrow /></a><a className="button button-outline" href="#contact">Live demo / Coming soon <Arrow /></a><a className="button button-outline" href="#contact">Documentation / Coming soon <Arrow /></a></div>
        <button className="back-to-files" type="button" onClick={closeCase}>← Back to Case Files</button>
      </div>
      <button className="case-toggle" type="button" aria-expanded={expanded} aria-controls="case-001-content" onClick={() => setExpanded((value) => !value)}><span>{expanded ? "Close case file" : "View case file"}</span><Arrow /></button>
    </article>
  );
}
