function Timeline() {
  const steps = [
    "Upload",
    "Extract",
    "Rules",
    "Decision",
    "Audit",
  ];

  return (
    <section className="section">
      <h2
        style={{
          textAlign: "center",
          marginBottom: "45px",
          fontSize: "34px",
        }}
      >
        GroundSet Decision Flow
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {steps.map((step, index) => (
          <div
            key={index}
            className="card"
            style={{
              flex: 1,
              minWidth: "170px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                color: "#60a5fa",
                marginBottom: "10px",
              }}
            >
              {index + 1}
            </h3>

            <h4>{step}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;