export default function DecisionCard() {
  return (
    <section
      style={{
        padding: "80px 10%",
        background: "#0B1020",
        color: "white",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        Final Decision
      </h2>

      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#111827",
          borderRadius: "20px",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#22C55E",
            fontSize: "55px",
            marginBottom: "20px",
          }}
        >
          APPROVED
        </h1>

        <p style={{ color: "#9CA3AF", fontSize: "20px" }}>
          Invoice satisfies all deterministic business rules.
        </p>
      </div>
    </section>
  );
}