import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { crmRocketCaseStudy } from "@/data/crm-rocket";

export const metadata: Metadata = {
  title: "CRM Rocket Case Study | Assadavoot Anukool",
  description:
    "A CRM and loyalty front-end case study covering my role, reusable components, state management, form validation and REST API integration."
};

export default function CrmRocketPage() {
  const caseStudy = crmRocketCaseStudy;

  return (
    <PageShell kicker="// Project Case Study" title={caseStudy.title} description={caseStudy.summary}>
      <Link href="/projects" className="case-study-back">
        <ArrowLeft size={17} aria-hidden="true" />
        All projects
      </Link>

      <dl className="case-study-context">
        {caseStudy.context.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="case-study-overview">
        <section className="case-study-panel" aria-labelledby="crm-problem">
          <p className="kicker">01 / The problem</p>
          <h2 id="crm-problem">Connected loyalty workflows</h2>
          <p>{caseStudy.problem}</p>
        </section>

        <section className="case-study-panel" aria-labelledby="crm-role">
          <p className="kicker">02 / My role</p>
          <h2 id="crm-role">From requirements to release</h2>
          <ul>
            {caseStudy.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="crm-approach">
        <div className="case-study-heading">
          <p className="kicker">03 / Workflow examples</p>
          <h2 id="crm-approach">A closer look at the work</h2>
        </div>
        <div className="case-study-workflows">
          {caseStudy.workflows.map((workflow) => (
            <article key={workflow.title} className="case-study-panel workflow-panel">
              <h3>{workflow.title}</h3>
              <div className="workflow-outline">
                <p className="project-label">Workflow overview</p>
                <ol>
                  {workflow.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <dl className="workflow-details">
                <div><dt>The challenge</dt><dd>{workflow.challenge}</dd></div>
                <div><dt>My implementation</dt><dd>{workflow.implementation}</dd></div>
                <div><dt>What it enables</dt><dd>{workflow.outcome}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="crm-technical">
        <div className="case-study-heading">
          <p className="kicker">04 / Technical approach</p>
          <h2 id="crm-technical">How I built the front end</h2>
        </div>
        <div className="case-study-approach">
          {caseStudy.approach.map((item, index) => (
            <article key={item.title} className="case-study-panel">
              <span className="case-study-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="crm-impact">
        <div className="case-study-heading">
          <p className="kicker">05 / Impact</p>
          <h2 id="crm-impact">What this enables</h2>
        </div>
        <div className="case-study-impact">
          {caseStudy.impact.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="case-study-contact">
        <p>Interested in how I approach front-end development?</p>
        <Link href="/contact" className="primary-action">
          Get in touch
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
