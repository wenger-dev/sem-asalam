import React from "react";

export default function PrivacyPage() {
  return (
    <div style={{ padding: "80px 0", backgroundColor: "var(--bg-primary)" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <span className="section-subtitle" style={{ fontFamily: "var(--font-ui)", color: "var(--color-orange)", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "16px", display: "block" }}>
          Legal Information
        </span>
        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "40px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>
          Privacy Policy
        </h1>
        
        <div style={{ fontSize: "15px", lineHeight: "1.8", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "24px" }}>
          <p><strong>Effective Date: June 29, 2026</strong></p>
          
          <p>
            SEM-ASALAM DESIGN LTD (\"we,\" \"us,\" or \"our\"), operating from Kigali, Rwanda, respects your privacy and is committed to protecting the corporate and personal data you share across our web systems, applications, and offline creative consultancy pipelines.
          </p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            1. Information We Collect
          </h2>
          <p>
            We collect parameters directly submitted by you through our interactive project inquiry calculator, budget selectors, CV upload forms, and email channels:
          </p>
          <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li><strong>Identity details:</strong> Name, business scale type, company name, and job specifications.</li>
            <li><strong>Contact details:</strong> Email address, phone number, and preferred communication channels.</li>
            <li><strong>Project parameters:</strong> Project descriptions, target timelines, budgets, and brief documents.</li>
          </ul>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            2. How We Use Your Information
          </h2>
          <p>
            We utilize collected data purely to:
          </p>
          <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>Review project requirements and construct accurate budget pricing.</li>
            <li>Respond to recruitment applications.</li>
            <li>Improve load-times, sitemap architectures, and accessibility metrics.</li>
          </ul>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            3. Data Retention & Security
          </h2>
          <p>
            We implement high-grade local security databases to store data. We never sell, lease, or share client information with external brokers without explicit contractual consent. All brief files uploaded are purged from systems 6 months after client handovers.
          </p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginTop: "20px" }}>
            4. Contact Us
          </h2>
          <p>
            If you have questions regarding these privacy regulations, please reach out to our legal department at:
            <br />
            <strong>Email:</strong> sem.asalamdesignltd@gmail.com
            <br />
            <strong>Address:</strong> Kigali, Rwanda
          </p>
        </div>
      </div>
    </div>
  );
}
