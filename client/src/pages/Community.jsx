export default function Community() {
  return (
    <div style={{ padding: "50px", fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ color: "#065f46", fontSize: "32px" }}>
        Community Impact 🌍
      </h1>

      <p style={{ marginTop: "15px", fontSize: "18px", maxWidth: "700px" }}>
        This page showcases how climate finance generated through verified
        blue carbon credits is transparently distributed to local communities
        involved in conservation and restoration.
      </p>

      <div style={{ marginTop: "40px" }}>
        <h3>👥 Participating Communities</h3>
        <ul style={{ marginTop: "10px", fontSize: "16px" }}>
          <li>Coastal Mangrove Protection Group – Odisha</li>
          <li>Seagrass Restoration Collective – Tamil Nadu</li>
          <li>Salt Marsh Conservation Society – Gujarat</li>
        </ul>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h3>💰 Climate Finance Allocation</h3>
        <ul style={{ marginTop: "10px", fontSize: "16px" }}>
          <li>60% – Local livelihoods & employment</li>
          <li>25% – Ecosystem restoration</li>
          <li>15% – Monitoring & governance</li>
        </ul>
      </div>
    </div>
  );
}
