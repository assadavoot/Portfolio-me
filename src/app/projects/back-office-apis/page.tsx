import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { backOfficeApiCaseStudy } from "@/data/back-office-apis";

export const metadata: Metadata = {
  title: "REST API & SQL Case Study | Assadavoot Anukool",
  description: "Full Stack work at Natchat covering React / Next.js applications, Node.js / Express REST APIs, CRUD features, authentication and SQL data models."
};

export default function BackOfficeApisPage() {
  const caseStudy = backOfficeApiCaseStudy;

  return (
    <PageShell kicker="// Full Stack Case Study" title={caseStudy.title} description={caseStudy.summary}>
      <Link href="/projects" className="case-study-back">
        <ArrowLeft size={17} aria-hidden="true" />All projects
      </Link>
      <dl className="case-study-context">
        {caseStudy.context.map((item) => (
          <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
        ))}
      </dl>
      <div className="case-study-overview">
        <section className="case-study-panel" aria-labelledby="api-context">
          <p className="kicker">01 / Context</p>
          <h2 id="api-context">Internal application workflows</h2>
          <p>{caseStudy.overview}</p>
        </section>
        <section className="case-study-panel" aria-labelledby="api-contribution">
          <p className="kicker">02 / My contribution</p>
          <h2 id="api-contribution">From interface to API</h2>
          <ul>{caseStudy.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      <section className="case-study-section" aria-labelledby="api-layers">
        <div className="case-study-heading">
          <p className="kicker">03 / Technical scope</p>
          <h2 id="api-layers">Where I contributed</h2>
        </div>
        <div className="api-scope-grid">
          {caseStudy.layers.map((layer, index) => (
            <article key={layer.title} className="case-study-panel">
              <span className="case-study-number">0{index + 1}</span>
              <h3>{layer.title}</h3>
              <p className="api-stack">{layer.stack}</p>
              <p>{layer.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="case-study-section" aria-labelledby="api-impact">
        <div className="case-study-heading">
          <p className="kicker">04 / Impact</p>
          <h2 id="api-impact">What this work supported</h2>
        </div>
        <div className="case-study-impact">
          {caseStudy.impact.map((item) => (
            <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>
          ))}
        </div>
      </section>
      <div className="case-study-contact">
        <p>Looking for a developer with front-end depth and hands-on API experience?</p>
        <Link href="/contact" className="primary-action">
          Get in touch<ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
