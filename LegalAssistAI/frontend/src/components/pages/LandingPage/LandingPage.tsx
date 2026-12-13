import { Link } from "react-router-dom";
import "./LandingPage.css";

const features = [
  {
    icon: "⚖",
    title: "AI Legal Research",
    description:
      "Discover relevant judgments, legal provisions and precedents with source-backed legal research.",
  },
  {
    icon: "✦",
    title: "AI Legal Assistant",
    description:
      "Ask legal questions, understand complex judgments and explore legal procedures through AI.",
  },
  {
    icon: "▤",
    title: "Smart Document Drafting",
    description:
      "Prepare legal notices, petitions, affidavits and other documents using structured templates.",
  },
  {
    icon: "▣",
    title: "Case Management",
    description:
      "Organize client matters, track hearings, manage documents and monitor important deadlines.",
  },
  {
    icon: "⌑",
    title: "Court Filing Preparation",
    description:
      "Prepare court-specific filing checklists and organize documents before submission.",
  },
  {
    icon: "▧",
    title: "Document Management",
    description:
      "Keep case documents organized, accessible and connected to their respective matters.",
  },
];

const steps = [
  {
    number: "01",
    title: "Research your case",
    description: "Find relevant judgments, legislation and legal authorities.",
  },
  {
    number: "02",
    title: "Prepare your documents",
    description:
      "Create structured legal drafts using templates and AI assistance.",
  },
  {
    number: "03",
    title: "Review and organize",
    description:
      "Review drafts, organize supporting documents and verify citations.",
  },
  {
    number: "04",
    title: "Prepare for filing",
    description: "Complete filing checklists and prepare your filing package.",
  },
];

function Logo() {
  return (
    <Link to="/" className="brand">
      <span className="brand-icon">⚖</span>
      <span>
        LegalAssist<span className="brand-highlight"> AI</span>
      </span>
    </Link>
  );
}

function DashboardPreview() {
  return (
    <div className="dashboard-preview">
      <div className="preview-topbar">
        <div>
          <span className="preview-dot" />
          <span className="preview-dot" />
          <span className="preview-dot" />
        </div>
        <span>LEGALASSIST AI WORKSPACE</span>
        <span className="preview-status">● Demo</span>
      </div>

      <div className="preview-body">
        <aside className="preview-sidebar">
          <div className="preview-logo">⚖ LA</div>
          <span className="preview-nav active">▦ Overview</span>
          <span className="preview-nav">▤ My Matters</span>
          <span className="preview-nav">⌕ Research</span>
          <span className="preview-nav">✦ AI Assistant</span>
          <span className="preview-nav">▧ Documents</span>
          <span className="preview-nav">▣ Court Filing</span>
        </aside>

        <div className="preview-content">
          <div className="preview-heading">
            <div>
              <small>MONDAY, 14 DECEMBER</small>
              <h3>Good morning, Advocate</h3>
              <p>Here's what's happening with your practice.</p>
            </div>
            <div className="preview-avatar">A</div>
          </div>

          <div className="preview-stats">
            <div className="preview-stat">
              <span>Active Matters</span>
              <strong>24</strong>
              <small>Across all cases</small>
            </div>
            <div className="preview-stat">
              <span>Upcoming Hearings</span>
              <strong>08</strong>
              <small>Next 7 days</small>
            </div>
            <div className="preview-stat">
              <span>Draft Documents</span>
              <strong>12</strong>
              <small>In progress</small>
            </div>
          </div>

          <div className="preview-lower">
            <div className="preview-panel">
              <h4>Recent Matters</h4>
              {[
                ["ABC vs XYZ", "Civil Recovery", "Active"],
                ["State vs Sharma", "Criminal Matter", "Pending"],
                ["Kumar vs Authority", "Writ Petition", "Active"],
              ].map(([name, type, status]) => (
                <div className="preview-case" key={name}>
                  <div>
                    <strong>{name}</strong>
                    <small>{type}</small>
                  </div>
                  <span>{status}</span>
                </div>
              ))}
            </div>

            <div className="preview-panel preview-ai">
              <span className="ai-sparkle">✦</span>
              <h4>AI Legal Assistant</h4>
              <p>What legal matter can I help you research today?</p>
              <div className="preview-prompt">
                Ask a legal question...
                <span>↑</span>
              </div>
            </div>
          </div>
          <small className="preview-disclaimer">
            Illustrative dashboard · All records are demo data
          </small>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="landing-page">
      {/* Navigation */}
      <header className="landing-header">
        <nav className="landing-nav container">
          <Logo />

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#about">About</a>
          </div>

          <div className="nav-actions">
            <Link to="/signin" className="nav-signin">
              Sign In
            </Link>
            <Link to="/signup" className="button button-primary nav-cta">
              Get Started <span>→</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-glow" />
        <div className="container hero-container">
          <div className="hero-copy">
            <div className="hero-badge">
              <span>✦</span> THE FUTURE OF LEGAL PRACTICE
            </div>

            <h1>
              Your Legal Practice.
              <br />
              <span>Smarter with AI.</span>
            </h1>

            <p className="hero-description">
              Research judgments, draft legal documents and manage your cases —
              all from one intelligent workspace designed for modern legal
              professionals.
            </p>

            <div className="hero-actions">
              <Link to="/signup" className="button button-gold">
                Get Started for Free <span>→</span>
              </Link>
              <a href="#features" className="button button-outline">
                Explore Features
              </a>
            </div>

            <div className="hero-trust">
              <span>✓</span> Built for Indian legal professionals
              <span className="trust-divider">·</span>
              <span>✓</span> Lawyer-controlled workflows
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-decoration decoration-one" />
            <div className="visual-decoration decoration-two" />
            <DashboardPreview />
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      {/* Trust strip */}
      <section className="trust-strip" id="about">
        <div className="container trust-inner">
          <p>ONE WORKSPACE FOR YOUR ENTIRE LEGAL PRACTICE</p>
          <div className="trust-items">
            <span>⚖ Legal Research</span>
            <span>✦ AI Assistance</span>
            <span>▤ Document Drafting</span>
            <span>▣ Case Management</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section section-padding" id="features">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">POWERFUL FEATURES</span>
            <h2>
              Everything your legal practice
              <br />
              <span>needs in one place.</span>
            </h2>
            <p>
              Spend less time on repetitive work and more time focusing on your
              clients and cases.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#how-it-works">
                  Explore feature <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="workflow-section section-padding" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">A SIMPLER WORKFLOW</span>
            <h2>
              From case research to
              <br />
              <span>filing preparation.</span>
            </h2>
            <p>
              A connected workflow that helps advocates organize their work at
              every stage.
            </p>
          </div>

          <div className="workflow-grid">
            {steps.map((step, index) => (
              <article className="workflow-card" key={step.number}>
                <div className="workflow-number">{step.number}</div>
                <div className="workflow-connector">
                  {index !== steps.length - 1 && <span>→</span>}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <span className="eyebrow">YOUR LEGAL WORKSPACE AWAITS</span>
            <h2>
              Make your legal practice
              <br />
              <span>work smarter.</span>
            </h2>
            <p>
              Bring research, drafting and case management together with
              LegalAssist AI.
            </p>
            <Link to="/signup" className="button button-gold">
              Create Your Free Account <span>→</span>
            </Link>
            <small>No credit card required for the demo experience.</small>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container footer-content">
          <div>
            <Logo />
            <p>Intelligent tools for a more organized legal practice.</p>
          </div>

          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} LegalAssist AI.</span>
          <span>
            AI-generated legal content requires independent verification by a
            qualified advocate.
          </span>
        </div>
      </footer>
    </main>
  );
}
