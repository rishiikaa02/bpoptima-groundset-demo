export default function AuditTrail() {
  const logs = [
    "Invoice uploaded successfully",
    "OCR extracted structured fields",
    "Policy rules evaluated",
    "Decision generated",
    "Audit record stored"
  ];

  return (
    <section
      style={{
        padding: "80px 10%",
        background: "#050816",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "40px",
        }}
      >
        Audit Trail
      </h2>

      <div
        style={{
          maxWidth: "850px",
          margin: "auto",
        }}
      >
        {logs.map((log, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: "20px",
              marginBottom: "25px",
              padding: "20px",
              background: "#111827",
              borderRadius: "12px",
            }}
          >
            <strong style={{ color: "#4F7FFF" }}>
              {index + 1}
            </strong>

            <span>{log}</span>
          </div>
        ))}
      </div>
    </section>
  );
}