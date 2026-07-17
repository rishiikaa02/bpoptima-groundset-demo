function ExtractedFields() {

  const fields = [

    ["Invoice ID","INV-20481"],

    ["Vendor","ABC Logistics"],

    ["Amount","₹1,52,000"],

    ["Currency","INR"],

    ["Date","17 Jul 2026"],

    ["Confidence","99.2%"]

  ];

  return (

    <section className="section">

      <h2
        style={{
          marginBottom:"35px",
          textAlign:"center"
        }}
      >
        Extracted Structured Data
      </h2>

      <div className="grid3">

        {fields.map((item,index)=>(

          <div
            key={index}
            className="card"
          >

            <h4
              style={{
                color:"#60a5fa"
              }}
            >
              {item[0]}
            </h4>

            <p
              style={{
                marginTop:"15px",
                fontSize:"20px"
              }}
            >
              {item[1]}
            </p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default ExtractedFields;