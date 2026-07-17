import { Upload } from "lucide-react";

function UploadCard() {
  return (
    <section id="demo" className="section">
      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          marginBottom: "20px",
        }}
      >
        Interactive Decision Playground
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          maxWidth: "700px",
          margin: "0 auto 50px",
        }}
      >
        Instead of reading about GroundSet, experience how enterprise
        decisions are made.
      </p>

      <div
        className="card"
        style={{
          textAlign: "center",
          padding: "70px",
        }}
      >
        <Upload
          size={70}
          color="#3b82f6"
          style={{ marginBottom: "20px" }}
        />

        <h2>Upload Enterprise Document</h2>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "15px",
            marginBottom: "30px",
          }}
        >
          Invoice • Insurance Claim • Compliance Report • Bank Statement
        </p>

        <button className="btn">
          Upload Sample Invoice
        </button>
      </div>
    </section>
  );
}

export default UploadCard;