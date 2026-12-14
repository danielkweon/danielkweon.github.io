import { createSignal, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";

function Job(props: {
  logo: string;
  rotation: string;
  children: JSX.Element;
}) {
  const [interactive, setInteractive] = createSignal(false);
  const [expanded, setExpanded] = createSignal(true);
  onSettled(() => {
    setExpanded(false);
    setInteractive(true);
  });

  return (
    <li
      class="job"
      onClick={(event) => {
        const selection = getSelection();
        if (selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) return;
        setExpanded((open) => !open);
      }}
    >
      <img class="job-logo" style={`--logo-r: ${props.rotation}`} src={props.logo} alt="" loading="lazy" />
      <div class="job-body">
        {props.children}
        <button
          class="more-toggle"
          type="button"
          hidden={!interactive()}
          aria-expanded={interactive() ? (expanded() ? "true" : "false") : undefined}
          onClick={(event) => {
            event.stopPropagation();
            setExpanded((open) => !open);
          }}
        >{interactive() ? (expanded() ? "− less" : "+ more") : ""}</button>
      </div>
    </li>
  );
}

export default function Work() {
  return (
    <section class="paper work" style="--col: 1 / 8; --row: span 2; --drop: var(--cell); --r: 0.4deg">
      <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
      <span class="section-label"><span>/ work</span></span>
      <a class="work-resume" href="assets/Daniel_Kweon_Resume_2026.pdf">
        <svg viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
        </svg>{" "}
        Resume
      </a>
      <ol class="work-list">
        <Job logo="assets/work/adaptive-security.png" rotation="-1.5deg">
            <div class="job-head">
              <h2 class="job-company">Adaptive Security</h2>
              <span class="job-team">AI Security &amp; Governance Startup (Series B)</span>
              <span class="job-dates">May 2026 – Oct 2026</span>
              <p class="job-role">Software Engineer</p>
            </div>
            <p class="job-summary">
              Built the Windows agent for an AI governance product, along with
              the backend for tracking AI activity and enforcing company policies.
              The work spanned device software, rollout controls, event processing,
              and a feed connecting activity from both employees and AI coding agents.
            </p>
            <ul class="job-points">
              <li>
                Built a Windows device agent in Rust for AI governance, enabling
                AI app detection and usage visibility; scaled deployment
                from 0&nbsp;→&nbsp;20 enterprise customers across 1,500+ endpoints using
                fleet health monitoring, staged rollouts, and rollback controls.
              </li>
              <li>
                Developed device-agent enforcement and admin controls for AI usage
                policies using deterministic evaluation and an Amazon
                Bedrock-hosted LLM classifier, with a 500&nbsp;ms end-to-end
                fail-open timeout.
              </li>
              <li>
                Implemented a Kafka pipeline processing 500K+ device and agentic
                events per day to detect policy violations, sensitive data, and
                malicious content, using RDS for operational workloads and
                ClickHouse for analytics.
              </li>
              <li>
                Led design of a unified activity model powering a governance feed
                for user and agentic actions; correlated prompts, tool calls,
                skills, and file activity captured through Codex, Claude Code,
                and Copilot hooks and OpenTelemetry.
              </li>
            </ul>
            <dl class="job-tech">
              <div><dt>Languages</dt><dd>Rust · Java · TypeScript</dd></div>
              <div><dt>Infra</dt><dd>ECS&nbsp;Fargate · Kafka · ClickHouse · RDS · S3 · Bedrock</dd></div>
            </dl>
        </Job>
        <Job logo="assets/work/macro.png" rotation="1deg">
            <div class="job-head">
              <h2 class="job-company">Macro</h2>
              <span class="job-team">AI Productivity Suite Startup (Series A)</span>
              <span class="job-dates">Jul 2024 – Jan 2026</span>
              <p class="job-role">Software Engineer</p>
            </div>
            <p class="job-summary">
              Owned the collaborative editor and shared metadata platform behind
              the workspace, covering AI writing, automated tagging, and relationships
              between items. Also led development of the task system we used to
              replace Linear internally.
            </p>
            <ul class="job-points">
              <li>
                Led development and company-wide adoption of an in-product task
                management system, replacing Linear and serving
                3 external customers; users created 1K+ tasks in the first month.
              </li>
              <li>
                Owned the Markdown editor accounting for 50%+ of in-product
                activity; delivered real-time collaboration and AI writing
                workflows and improved reliability through telemetry and
                performance tuning.
              </li>
              <li>
                Led the design and implementation of a permissions-aware
                properties service supporting user and system properties,
                automated tagging, and relationship inference; aligned 3 product
                teams on shared property semantics.
              </li>
              <li>
                Owned the metadata &amp; properties platform across all workspace
                entity types, enabling extensibility and unified querying.
              </li>
              <li>
                Integrated LibreOfficeKit (C++/WebAssembly) for in-browser DOCX
                rendering and editing, reducing load times by 40%+.
              </li>
            </ul>
            <dl class="job-tech">
              <div><dt>Languages</dt><dd>Rust · TypeScript · C++</dd></div>
              <div><dt>Frameworks</dt><dd>SolidJS · TanStack</dd></div>
              <div><dt>Infra</dt><dd>ECS&nbsp;Fargate · RDS</dd></div>
            </dl>
        </Job>
        <Job logo="assets/work/amazon.png" rotation="-1deg">
            <div class="job-head">
              <h2 class="job-company">Amazon</h2>
              <span class="job-team">Amazon Business Inventory Replenishment Services</span>
              <span class="job-dates">Oct 2022 – Oct 2023</span>
              <p class="job-role">Software Engineer II</p>
            </div>
            <p class="job-summary">
              Built a work-order system for Amazon Business inventory replenishment,
              covering scheduling and service-provider assignment. Developed and
              ran the backend pipeline that processed those orders.
            </p>
            <ul class="job-points">
              <li>
                Built and launched an Amazon Business inventory-replenishment
                work order system, automating scheduling and service provider
                assignment for 3 external customers.
              </li>
              <li>
                Developed and operated an AWS pipeline for work order validation
                and downstream data delivery, reducing manual processing and
                providing near-real-time operational visibility.
              </li>
            </ul>
            <dl class="job-tech">
              <div><dt>Languages</dt><dd>Java · Python</dd></div>
              <div><dt>Frameworks</dt><dd>React</dd></div>
              <div><dt>Infra</dt><dd>ECS&nbsp;Fargate · Lambda · SQS · DynamoDB · RDS · S3</dd></div>
            </dl>
        </Job>
        <Job logo="assets/work/bloomberg.png" rotation="1.5deg">
            <div class="job-head">
              <h2 class="job-company">Bloomberg L.P.</h2>
              <span class="job-team">Fixed Income Trading Infrastructure</span>
              <span class="job-dates">Jan 2021 – Aug 2022</span>
              <p class="job-role">Software Engineer</p>
            </div>
            <p class="job-summary">
              Worked on the billing platform behind fixed-income trading and
              the tools around it: revenue forecasting, a backtesting framework,
              and a clearinghouse simulator.
            </p>
            <ul class="job-points">
              <li>
                Extended and maintained a fixed-income trading billing platform
                and C++ library supporting $300M+ in annual revenue across
                multiple trading workflows.
              </li>
              <li>
                Built infrastructure for revenue forecasting and end-to-end
                trade testing, including a security classification API,
                backtesting framework, and clearinghouse simulator.
              </li>
            </ul>
            <dl class="job-tech">
              <div><dt>Languages</dt><dd>C++ · Python · TypeScript</dd></div>
              <div><dt>Infra</dt><dd>BAS · Kafka · Comdb2 · Redis</dd></div>
            </dl>
        </Job>
      </ol>
    </section>
  );
}
