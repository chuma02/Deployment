export default function Home() {
  const deploymentStages = [
    {
      name: "Quality Gates",
      detail: "Lint, type safety, dependency audit, compliance checks",
      status: "Healthy",
    },
    {
      name: "Staging Promotion",
      detail: "Manual approval with canary rollout policy",
      status: "Ready",
    },
    {
      name: "Production Observability",
      detail: "Core Web Vitals, Sentry alerts, tenant-level telemetry",
      status: "Active",
    },
  ];

  return (
    <div className="page-shell">
      <main className="content-wrap">
        <section className="hero-panel">
          <p className="eyebrow">Enterprise SaaS Platform</p>
          <h1>Production Deployment Command Center</h1>
          <p className="subtitle">
            This deployment baseline demonstrates enterprise-grade release
            safety, compliance controls, and global runtime monitoring for
            multi-tenant SaaS workloads.
          </p>
          <div className="cta-row">
            <a href="/api/health" className="button-primary">
              View Health Endpoint
            </a>
            <a href="https://vercel.com/docs" className="button-secondary">
              Vercel Runtime Guidance
            </a>
          </div>
        </section>

        <section className="grid-panel" aria-label="deployment stages">
          {deploymentStages.map((stage) => (
            <article key={stage.name} className="stage-card">
              <p className="stage-title">{stage.name}</p>
              <p className="stage-detail">{stage.detail}</p>
              <span className="stage-badge">{stage.status}</span>
            </article>
          ))}
        </section>

        <section className="compliance-panel">
          <h2>Enterprise Controls Enabled</h2>
          <ul>
            <li>Role-aware access boundaries and tenant context propagation</li>
            <li>Audit event model for privileged operations</li>
            <li>Security headers and hardened CSP for browser defenses</li>
            <li>Automated CI policy checks before production promotion</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
