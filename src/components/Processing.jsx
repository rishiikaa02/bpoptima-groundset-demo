import { LoaderCircle } from "lucide-react";

function Processing() {
  return (
    <section className="section">

      <div className="card">

        <h2 style={{ marginBottom: "30px" }}>
          AI Processing
        </h2>

        <div
          style={{
            display: "flex",
            gap: "18px",
            alignItems: "center",
          }}
        >
          <LoaderCircle
            size={40}
            color="#3b82f6"
          />

          <div>

            <h3>Understanding Enterprise Evidence...</h3>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "10px",
              }}
            >
              OCR • Entity Extraction • Classification • Validation
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Processing;