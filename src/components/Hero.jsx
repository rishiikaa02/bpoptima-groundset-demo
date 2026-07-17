import hero from "../assets/hero.png";

function Hero() {
  return (
    <section className="section">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        <div>
          <span
            style={{
              color: "#60a5fa",
              fontWeight: "600",
              letterSpacing: "1px",
            }}
          >
            BPOptima • GroundSet
          </span>

          <h1 className="title" style={{ marginTop: "18px" }}>
            Enterprise Decisions
            <br />
            Powered by
            <span style={{ color: "#3b82f6" }}> Deterministic AI</span>
          </h1>

          <p className="subtitle">
            GroundSet transforms enterprise evidence into structured data,
            evaluates deterministic policy rules, generates auditable decisions,
            and routes every outcome with complete transparency.
          </p>

          <a href="#demo" className="btn">
            Try Interactive Demo
          </a>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            src={hero}
            alt="Hero"
            style={{
              width: "100%",
              maxWidth: "520px",
              borderRadius: "20px",
              boxShadow: "0 0 40px rgba(37,99,235,.25)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;