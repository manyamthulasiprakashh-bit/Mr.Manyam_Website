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

const researchCaseNav = [
  { label: "Problem", id: "case-002-problem" },
  { label: "Hypothesis", id: "case-002-hypothesis" },
  { label: "Investigation", id: "case-002-investigation" },
  { label: "Documents", id: "case-002-documents" },
  { label: "Web research", id: "case-002-web" },
  { label: "Architecture", id: "case-002-architecture" },
  { label: "Engineering", id: "case-002-engineering" },
  { label: "Validation", id: "case-002-validation" },
  { label: "Deployment", id: "case-002-deployment" },
  { label: "Security", id: "case-002-security" },
  { label: "Limitations", id: "case-002-limitations" },
  { label: "Lessons", id: "case-002-lessons" },
  { label: "Next", id: "case-002-next" },
  { label: "Result", id: "case-002-result" },
];

const developerOpsCaseNav = [
  { label: "Problem", id: "case-003-problem" },
  { label: "Why it matters", id: "case-003-why" },
  { label: "Architecture", id: "case-003-architecture" },
  { label: "Data flow", id: "case-003-flow" },
  { label: "GitHub", id: "case-003-github" },
  { label: "Workflow", id: "case-003-workflow" },
  { label: "Current state", id: "case-003-current" },
  { label: "Limitations", id: "case-003-limitations" },
  { label: "Next steps", id: "case-003-next" },
];

export function DeveloperOpsCaseFile({ Arrow }: CaseFileProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState(developerOpsCaseNav[0].id);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#case-003") setExpanded(true);
    };
    const openFromEvent = (event: Event) => {
      if ((event as CustomEvent<string>).detail === "case-003") setExpanded(true);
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
    const sections = developerOpsCaseNav.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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
    <article className={`case-file ${expanded ? "is-expanded" : ""}`} id="case-003">
      <header className="case-heading"><span className="case-index">CASE 003</span><h3>AI-Powered Developer<br className="desktop-break" /> Operation Platform</h3><span className="case-accent" /></header>
      <div className="case-status"><span>Status</span><strong>BEING FRAMED</strong><p>An AI-assisted platform for developer operations and engineering workflow support.</p></div>
      <div className="case-question case-preview-question"><span>The question</span><p>How can AI help developers move from context gathering to action without slowing down the engineering loop?</p></div>
      <div className="case-file-body" id="case-003-content">
        <div className="case-progress" aria-label="Case study progress"><div className="case-progress-track"><span style={{ width: `${((developerOpsCaseNav.findIndex((item) => item.id === activeSection) + 1) / developerOpsCaseNav.length) * 100}%` }} /></div><span>{String(developerOpsCaseNav.findIndex((item) => item.id === activeSection) + 1).padStart(2, "0")} / {String(developerOpsCaseNav.length).padStart(2, "0")}</span></div>
        <nav className="case-local-nav" aria-label="Case study sections">{developerOpsCaseNav.map((item) => <a className={activeSection === item.id ? "is-active" : ""} href={`#${item.id}`} key={item.id}>{item.label}</a>)}</nav>
        <section className="case-study-section" id="case-003-problem"><div className="case-section-heading"><span>01 / The problem</span><p>Developer work often involves repeated context gathering before meaningful progress starts.</p></div><p className="case-statement">Engineering teams spend time collecting repository context, tracing recent changes, examining issues, checking deployment status, and translating operational signals into decisions. These tasks repeat across tickets, pull requests, and release work and can slow the path from intent to action.</p></section>
        <section className="case-study-section" id="case-003-why"><div className="case-section-heading"><span>02 / Why this problem matters</span><p>Context switching is expensive in real engineering work.</p></div><p className="case-statement">When developers have to manually assemble context from code, issues, CI, docs, and runtime signals, the time spent on investigation can dominate the work. A platform that helps surface the right evidence earlier has the potential to reduce friction, improve handoff quality, and give teams a more structured operating loop.</p></section>
        <section className="case-study-section" id="case-003-architecture"><div className="case-section-heading"><span>03 / System architecture</span><p>The system is designed around AI-assisted operations rather than a single model-only interface.</p></div><div className="case-architecture"><div className="architecture-node"><span>01</span><strong>Developer task</strong><p>A ticket, issue, workflow request, or operational question begins the flow.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>02</span><strong>Context adapters</strong><p>GitHub, repository state, app metadata, and operational inputs are collected through adapters.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>03</span><strong>AI operations layer</strong><p>An agent or orchestration layer interprets the task, chooses which context to inspect, and structures the reasoning.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>04</span><strong>Workflow engine</strong><p>Tasks are coordinated into actionable developer operations: triage, context preparation, summarization, and next-step guidance.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>05</span><strong>Output surface</strong><p>The result is returned as a clear recommendation, summary, or operational next step.</p></div></div></section>
        <section className="case-study-section" id="case-003-flow"><div className="case-section-heading"><span>04 / Frontend and backend data flow</span><p>Key data moves from the user interface into the AI operations pipeline and back.</p></div><div className="data-flow"><div className="data-flow-node"><span>01</span><strong>User request</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>02</span><strong>Frontend request payload</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>03</span><strong>Backend API</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>04</span><strong>Repository / GitHub / workflow context</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>05</span><strong>AI reasoning and orchestration</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>06</span><strong>Structured response</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>07</span><strong>Frontend display</strong></div></div><p className="case-statement">The frontend is the entry surface; the backend organizes the operational context and ensures the AI produces response content grounded in the available engineering artifacts rather than generic assumptions.</p></section>
        <section className="case-study-section" id="case-003-github"><div className="case-section-heading"><span>05 / GitHub integration</span><p>GitHub is a natural source of engineering context for this platform.</p></div><div className="case-detail-grid"><section className="case-detail-card"><span>Repository context</span><h4>Issues / PRs / commits</h4><p>The platform is designed to gather repository activity and work artifacts to inform developer-facing analysis.</p></section><section className="case-detail-card"><span>Operational evidence</span><h4>Code + workflow metadata</h4><p>Pull request history, task context, and linked changes provide the working signals on which AI assistance can act.</p></section><section className="case-detail-card"><span>Developer workflow</span><h4>Actionable summaries</h4><p>GitHub integration helps convert a noisy stream of updates into a useful starting point for decision-making.</p></section></div></section>
        <section className="case-study-section" id="case-003-workflow"><div className="case-section-heading"><span>06 / Developer operations workflow</span><p>The intended workflow is to reduce repeated setup and triage effort.</p></div><ul className="evidence-list"><li>Capture the developer task or operational question.</li><li>Collect relevant repository and GitHub context.</li><li>Identify the likely decision or troubleshooting path.</li><li>Compose a grounded response with the supporting signals.</li><li>Present a suggested next action or operational summary.</li></ul></section>
        <section className="case-study-section" id="case-003-current"><div className="case-section-heading"><span>07 / Current implementation</span><p>This project is still being framed rather than claimed as a production deployment.</p></div><div className="implementation-grid"><div><span>Primary focus</span><strong>AI-assisted developer operations</strong></div><div><span>AI pattern</span><strong>Agentic orchestration with context</strong></div><div><span>Data sources</span><strong>Repo / GitHub / engineering workflow signals</strong></div><div><span>Output style</span><strong>Operational summaries and next-step guidance</strong></div></div><p className="case-statement">The current implementation is best understood as a concept and design direction: the platform is being shaped around the repeated work developers do and the value of surfacing more context earlier in the process.</p></section>
        <section className="case-study-section" id="case-003-limitations"><div className="case-section-heading"><span>08 / Limitations</span><p>Limits are important to name honestly in the current stage.</p></div><ul className="evidence-list"><li>No verified public deployment is currently available.</li><li>Operational workflows require careful integration with real repository and CI contexts.</li><li>AI guidance depends on the quality and completeness of the available context.</li><li>Security and access boundaries are important when connecting to internal systems and GitHub data.</li><li>Developer tasks are highly variable, so generalized automation must remain transparent and controllable.</li></ul></section>
        <section className="case-study-section" id="case-003-next"><div className="case-section-heading"><span>09 / Future improvements</span><p>Future work is focused on making the system more practical and grounded.</p></div><ul className="evidence-list future-list"><li>Expand the workflow to include code review summaries, issue triage, and release context.</li><li>Add structured repository and GitHub retrieval so the AI can reason from current evidence rather than assumptions.</li><li>Refine the orchestration logic to separate retrieval, synthesis, and action recommendations.</li><li>Strengthen access control and environment isolation for real engineering environments.</li><li>Evaluate which developer operations benefit most from automation and which require human review.</li></ul></section>
        <div className="case-section-heading"><span>Project links</span><p>Repository access is available; public live deployment is not yet verified.</p></div>
        <button className="back-to-files" type="button" onClick={closeCase}>← Back to Case Files</button>
      </div>
      <button className="case-toggle" type="button" aria-expanded={expanded} aria-controls="case-003-content" onClick={() => setExpanded((value) => !value)}><span>{expanded ? "Close case file" : "View case file"}</span><Arrow /></button>
    </article>
  );
}

export function ResearchCaseFile({ Arrow }: CaseFileProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState(researchCaseNav[0].id);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#case-002") setExpanded(true);
    };
    const openFromEvent = (event: Event) => {
      if ((event as CustomEvent<string>).detail === "case-002") setExpanded(true);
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
    const sections = researchCaseNav.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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
    <article className={`case-file ${expanded ? "is-expanded" : ""}`} id="case-002">
      <header className="case-heading"><span className="case-index">CASE 002</span><h3>AI Research &amp; Document<br className="desktop-break" /> Agent</h3><span className="case-accent" /></header>
      <div className="case-status"><span>Status</span><strong>COMPLETED / DEPLOYED</strong><p>An evidence-grounded research workflow combining local documents and web sources.</p></div>
      <div className="case-question case-preview-question"><span>The question</span><p>Can an AI system combine document retrieval and web research<br className="desktop-break" /> into one grounded research workflow?</p></div>
      <div className="case-file-body" id="case-002-content">
        <div className="case-progress" aria-label="Case study progress"><div className="case-progress-track"><span style={{ width: `${((researchCaseNav.findIndex((item) => item.id === activeSection) + 1) / researchCaseNav.length) * 100}%` }} /></div><span>{String(researchCaseNav.findIndex((item) => item.id === activeSection) + 1).padStart(2, "0")} / {String(researchCaseNav.length).padStart(2, "0")}</span></div>
        <nav className="case-local-nav" aria-label="Case study sections">{researchCaseNav.map((item) => <a className={activeSection === item.id ? "is-active" : ""} href={`#${item.id}`} key={item.id}>{item.label}</a>)}</nav>
        <section className="case-study-section" id="case-002-problem"><div className="case-section-heading"><span>01 / The problem</span><p>Research information is fragmented across local documents and the web.</p></div><p className="case-statement">Researchers need to find passages, search current information, compare evidence, synthesize it, and trace answers back to sources. Doing this manually is slow and weakens the connection between an answer and its evidence.</p></section>
        <section className="case-study-section" id="case-002-hypothesis"><div className="case-section-heading"><span>02 / The hypothesis</span><p>An LLM should receive evidence before it is asked to synthesize.</p></div><div className="ai-flow"><strong>Documents + web sources</strong><i aria-hidden="true">↓</i><strong>Retrieval</strong><i aria-hidden="true">↓</i><strong>Relevant evidence</strong><i aria-hidden="true">↓</i><strong>LLM synthesis</strong><i aria-hidden="true">↓</i><strong>Grounded answer + citations</strong></div></section>
        <section className="case-study-section" id="case-002-investigation"><div className="case-section-heading"><span>03 / The investigation</span><p>The platform is designed around a Retrieval-Augmented Generation workflow.</p></div><div className="data-flow"><div className="data-flow-node"><span>01</span><strong>User research question</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>02</span><strong>Research session</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>03</span><strong>Document retrieval + web search</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>04</span><strong>Relevant evidence</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>05</span><strong>Context construction</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>06</span><strong>LLM generation</strong><i aria-hidden="true">↓</i></div><div className="data-flow-node"><span>07</span><strong>Cited research answer</strong></div></div></section>
        <section className="case-study-section" id="case-002-documents"><div className="case-section-heading"><span>04 / The document pipeline</span><p>Local knowledge is prepared for semantic retrieval.</p></div><div className="case-detail-grid"><section className="case-detail-card"><span>Supported inputs</span><h4>TXT / PDF / DOCX</h4><p>Users can upload common research document formats for indexing.</p></section><section className="case-detail-card"><span>Indexing</span><h4>Chunks + embeddings</h4><p>Documents are processed into relevant chunks and indexed so retrieval can use semantic similarity rather than keyword matching alone.</p></section><section className="case-detail-card"><span>Research context</span><h4>Persistent sessions</h4><p>Document retrieval is part of a repeatable research session instead of an isolated prompt.</p></section></div></section>
        <section className="case-study-section" id="case-002-web"><div className="case-section-heading"><span>05 / Web research</span><p>Tavily extends the workflow beyond the uploaded document set.</p></div><div className="ai-flow"><strong>LOCAL KNOWLEDGE</strong><i aria-hidden="true">+</i><strong>WEB KNOWLEDGE</strong><i aria-hidden="true">↓</i><strong>RELEVANT EVIDENCE BEFORE GENERATION</strong></div><p className="case-statement">Web retrieval provides current sources that can be combined with local documents before the answer is generated.</p></section>
        <section className="case-study-section" id="case-002-architecture"><div className="case-section-heading"><span>06 / The RAG architecture</span><p>Each stage makes the evidence path visible.</p></div><div className="case-architecture"><div className="architecture-node"><span>01</span><strong>User / research question</strong><p>The researcher starts a question inside a persistent research session.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>02</span><strong>Local documents</strong><p>Uploaded TXT, PDF, and DOCX files are embedded and searched.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>03</span><strong>Web sources</strong><p>Tavily retrieves relevant web evidence alongside local knowledge.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>04</span><strong>Retrieved evidence</strong><p>Relevant passages and web results are assembled into context.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>05</span><strong>Context builder</strong><p>The generation context keeps source material available for citation.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>06</span><strong>Gemini</strong><p>Gemini synthesizes an answer from the supplied evidence.</p><i aria-hidden="true">↓</i></div><div className="architecture-node"><span>07</span><strong>Grounded answer + citations</strong><p>The result connects the answer to its supporting sources.</p></div></div></section>
        <section className="case-study-section" id="case-002-engineering"><div className="case-section-heading"><span>07 / Technology decisions</span><p>The model is one part of a broader production-oriented system.</p></div><div className="implementation-grid"><div><span>Language</span><strong>Python</strong></div><div><span>Application</span><strong>FastAPI / Uvicorn</strong></div><div><span>Retrieval</span><strong>RAG / embeddings / vector search</strong></div><div><span>Models and web</span><strong>Gemini / Tavily</strong></div><div><span>Persistence</span><strong>SQLite / research sessions</strong></div><div><span>Delivery</span><strong>Git / GitHub / Render</strong></div></div><div className="case-section-heading"><span>Engineering surface</span><p>The project includes the system around the model.</p></div><ul className="evidence-list"><li>API structure and document management</li><li>Retrieval pipelines and persistent sessions</li><li>Error handling, testing, logging, and observability</li><li>Environment-variable configuration and deployment documentation</li></ul></section>
        <section className="case-study-section" id="case-002-validation"><div className="case-section-heading"><span>08 / Validation</span><p>Validation covered the application, repository, and deployment surfaces.</p></div><div className="case-detail-grid"><section className="case-detail-card"><span>Automated tests</span><h4>53 tests passed</h4><p>The completed system includes an automated test suite.</p></section><section className="case-detail-card"><span>Repository checks</span><h4>Syntax / SQLite / README</h4><p>Python syntax, generated SQLite ignore rules, and documentation were validated.</p></section><section className="case-detail-card"><span>Runtime checks</span><h4>Startup / health / UI</h4><p>Deployment startup, API health, and UI availability were included in validation.</p></section></div></section>
        <section className="case-study-section" id="case-002-deployment"><div className="case-section-heading"><span>09 / Deployment</span><p>The production service is deployed on Render.</p></div><div className="ai-flow"><strong>FastAPI</strong><i aria-hidden="true">+</i><strong>Uvicorn</strong><i aria-hidden="true">+</i><strong>Render</strong><i aria-hidden="true">↓</i><strong>LIVE RESEARCH SERVICE</strong></div><p className="case-statement">The application successfully starts and exposes the deployed service at the production URL.</p></section>
        <section className="case-study-section" id="case-002-security"><div className="case-section-heading"><span>10 / Security</span><p>Secrets stay outside the repository and deployment artifact.</p></div><div className="case-detail-grid"><section className="case-detail-card"><span>Configuration</span><h4>Environment variables</h4><p>Sensitive configuration is supplied through the runtime environment.</p></section><section className="case-detail-card"><span>Protected credentials</span><h4>No committed API keys</h4><p>Gemini and Tavily API keys remain outside GitHub and are never exposed in the portfolio.</p></section></div></section>
        <section className="case-study-section" id="case-002-limitations"><div className="case-section-heading"><span>11 / Limitations</span><p>Current constraints remain part of the evidence.</p></div><ul className="evidence-list"><li>Web research depends on external search availability.</li><li>LLM-generated answers can still contain errors.</li><li>Retrieval quality depends on document quality and indexing.</li><li>Free hosting may introduce cold-start latency.</li><li>The MVP is not yet designed for large-scale multi-user production workloads.</li><li>Advanced ranking and retrieval evaluation can be improved.</li></ul></section>
        <section className="case-study-section" id="case-002-lessons"><div className="case-section-heading"><span>12 / What I learned</span><p>The important engineering problem is the system surrounding the model.</p></div><div className="ai-flow"><strong>DATA</strong><i aria-hidden="true">→</i><strong>RETRIEVAL</strong><i aria-hidden="true">→</i><strong>CONTEXT</strong><i aria-hidden="true">→</i><strong>GENERATION</strong><i aria-hidden="true">→</i><strong>EVALUATION</strong><i aria-hidden="true">→</i><strong>OBSERVABILITY</strong><i aria-hidden="true">→</i><strong>DEPLOYMENT</strong></div><p className="case-statement">The project established practical understanding of RAG systems, vector retrieval, LLM integration, API design, testing, environment management, and deployment.</p></section>
        <section className="case-study-section" id="case-002-next"><div className="case-section-heading"><span>13 / Next investigation</span><p>Potential improvements for the next version.</p></div><ul className="evidence-list future-list"><li>Hybrid keyword + semantic retrieval</li><li>Reranking and better chunking strategies</li><li>Retrieval evaluation metrics and source quality scoring</li><li>Multi-document comparison and streaming responses</li><li>Authentication and user-specific research workspaces</li><li>Background research jobs and a production database</li><li>Improved observability and evaluation datasets</li></ul></section>
        <section className="case-study-section" id="case-002-result"><div className="case-section-heading"><span>14 / Final result</span><p>A working research workflow now connects local and web evidence.</p></div><div className="classification-grid"><div className="classification-card"><strong>DOCUMENT-AWARE</strong><p>Works across uploaded research documents.</p></div><div className="classification-card"><strong>WEB-AWARE</strong><p>Adds current web sources through Tavily.</p></div><div className="classification-card"><strong>RETRIEVAL-GROUNDED</strong><p>Builds context before generation.</p></div><div className="classification-card"><strong>CITATION-AWARE</strong><p>Connects answers to supporting sources.</p></div><div className="classification-card"><strong>TESTED</strong><p>53 automated tests passed.</p></div><div className="classification-card"><strong>DEPLOYED</strong><p>Available on Render.</p></div></div></section>
        <div className="case-section-heading"><span>Project links</span><p>The completed system is available to inspect and run.</p></div><div className="case-actions"><a className="button button-solid" href="https://ai-research-document-agent.onrender.com" target="_blank" rel="noreferrer">View project / Live demo <Arrow /></a><a className="button button-outline" href="https://github.com/manyamthulasiprakashh-bit/ai-research-document-agent" target="_blank" rel="noreferrer">GitHub <Arrow /></a></div>
        <button className="back-to-files" type="button" onClick={closeCase}>← Back to Case Files</button>
      </div>
      <button className="case-toggle" type="button" aria-expanded={expanded} aria-controls="case-002-content" onClick={() => setExpanded((value) => !value)}><span>{expanded ? "Close case file" : "View case file"}</span><Arrow /></button>
    </article>
  );
}
