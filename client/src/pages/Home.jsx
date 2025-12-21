import "../styles/global.css";

export default function Home() {
  return (
    <div className="home main-content">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Transparent <span>Blue Carbon</span><br />
            Registry for a Sustainable Future
          </h1>

          <p>
            A blockchain-powered platform to register, verify, and track blue carbon
            projects with tamper-proof records, reliable MRV, and fair climate finance
            for local communities.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Open Registry</button>
            <button className="secondary-btn">View Blockchain Ledger</button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        <div className="stat-card">
          <h2>42</h2>
          <p>Projects Registered</p>
        </div>
        <div className="stat-card">
          <h2>128k</h2>
          <p>tCO₂ Verified</p>
        </div>
        <div className="stat-card">
          <h2>96%</h2>
          <p>MRV Accuracy</p>
        </div>
        <div className="stat-card">
          <h2>18</h2>
          <p>Communities Benefited</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">Why This Registry Matters</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>⛓️ Blockchain Transparency</h3>
            <p>
              Every carbon credit is immutably recorded on-chain, eliminating
              fraud, double-counting, and data manipulation.
            </p>
          </div>

          <div className="feature-card">
            <h3>🛰️ MRV Verification</h3>
            <p>
              Carbon sequestration is validated using MRV techniques such as
              satellite data, field surveys, and community approval.
            </p>
          </div>

          <div className="feature-card">
            <h3>🌍 Blue Carbon Focus</h3>
            <p>
              Supports mangroves, seagrass, and salt marsh ecosystems that
              capture carbon faster and protect coastal regions.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤝 Community-Centric Finance</h3>
            <p>
              Ensures climate finance is transparently tracked and fairly
              distributed to local conservation communities.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="workflow">
        <h2 className="section-title">How It Works</h2>

        <div className="workflow-steps">
          <div className="step">
            <span>1</span>
            <p>Register blue carbon projects with geo-tagged details</p>
          </div>
          <div className="step">
            <span>2</span>
            <p>Verify sequestration using MRV methods</p>
          </div>
          <div className="step">
            <span>3</span>
            <p>Hash verified data and store it on blockchain</p>
          </div>
          <div className="step">
            <span>4</span>
            <p>Mint transparent carbon credits</p>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="cta">
        <h2>Building Trust in Climate Action</h2>
        <p>
          A scalable digital infrastructure for transparent carbon accounting
          and accountable climate finance.
        </p>
      </section>

    </div>
  );
}
