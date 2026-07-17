export default function Stakeholders() {
  const users = [
    "Chief Risk Officer",
    "CTO",
    "Investor",
    "Engineer"
  ];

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
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "40px",
        }}
      >
        Who This Demo Helps
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "25px",
        }}
      >
        {users.map((user, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              padding: "35px",
              borderRadius: "16px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            {user}
          </div>
        ))}
      </div>
    </section>
  );
}