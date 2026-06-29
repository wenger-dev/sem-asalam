import React from "react";

export default function TermsPage() {
  return (
    <div style={{ padding: "80px 0", backgroundColor: "var(--bg-primary)" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <span className="section-subtitle" style={{ fontFamily: "var(--font-ui)", color: "var(--color-orange)", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "16px", display: "block" }}>
          Legal Information
        </span>
        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "40px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>
          Terms & Conditions
        </h1>
        
        <div style={{ fontSize: "15px", lineHeight: "1.8", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "24px" }}>
          <p><strong>Last Updated: June 29, 2026</strong></p>
          
          <p>
            Welcome to the digital platform of SEM-ASALAM DESIGN LTD (\"SEM-ASALAM,\" \"we,\" or \"our\"). By accessing our website, submitting project inquiry details, or commissioning design workflows, you agree to comply with and be bound by the following terms.
          </p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            1. Scope of Commissions
          </h2>
          <p>
            SEM-ASALAM provides professional creative agency capabilities, including Website and Mobile App Development, Visual Identity Branding, Print Materials Production, Interior Spatial Renders, and Landscape Architecture. Project milestones, deliverables, payment sprint details, and project scopes will be explicitly defined in separate Master Services Agreements (MSA).
          </p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            2. Intellectual Property
          </h2>
          <p>
            All custom assets, source code (including Next.js layouts, HTML components, and database models), brand symbols, and 3D architectural blueprints designed by SEM-ASALAM remain our property until full contractual balance payments are settled. Upon final invoice clearance, ownership of final deliverables transfers entirely to the client.
          </p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            3. Client Deliverable Guarantees
          </h2>
          <p>
            While we guarantee 95+ performance metrics on Next.js compiles and WCAG-compliant web layouts, we are not responsible for software interruptions caused by third-party server hosts, updates to web engines, or client modification errors made outside our post-launch support cycles.
          </p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            4. Dispute Resolution
          </h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of the Republic of Rwanda. Any disputes arising under these parameters shall be resolved under the exclusive jurisdiction of the competent courts of Kigali, Rwanda.
          </p>
        </div>
      </div>
    </div>
  );
}
