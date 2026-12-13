import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkText: string;
  footerLink: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  footerText,
  footerLinkText,
  footerLink,
}: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon">⚖</span>
          <span>
            LegalAssist<span> AI</span>
          </span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">YOUR INTELLIGENT LEGAL WORKSPACE</span>

          <h1>
            Practice law.
            <br />
            <span>With intelligence.</span>
          </h1>

          <p>
            Bring legal research, document drafting and case management together
            in one secure workspace designed for modern legal professionals.
          </p>

          <div className="auth-benefits">
            <div>
              <span>✓</span>
              AI-assisted legal research
            </div>
            <div>
              <span>✓</span>
              Smarter document workflows
            </div>
            <div>
              <span>✓</span>
              Organized case management
            </div>
          </div>
        </div>

        <div className="auth-brand-footer">
          © {new Date().getFullYear()} LegalAssist AI
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container">
          <Link to="/" className="auth-mobile-brand">
            ⚖ LegalAssist <span>AI</span>
          </Link>

          <div className="auth-heading">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {children}

          <div className="auth-switch">
            {footerText} <Link to={footerLink}>{footerLinkText}</Link>
          </div>

          <div className="auth-legal-note">
            By continuing, you agree to our{" "}
            <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </div>
        </div>
      </section>
    </main>
  );
}
