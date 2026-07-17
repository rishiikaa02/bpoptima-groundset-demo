function Navbar() {
  return (
    <nav
      style={{
        padding: "20px 8%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #1e293b",
        position: "sticky",
        top: 0,
        background: "#020617",
        zIndex: 100,
      }}
    >
      <h2
        style={{
          color: "#3b82f6",
          fontWeight: "700",
          fontSize: "24px",
        }}
      >
        GroundSet
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          color: "#cbd5e1",
        }}
      >
        <a href="#">Home</a>
        <a href="#demo">Demo</a>
        <a href="#audit">Audit</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}

export default Navbar;