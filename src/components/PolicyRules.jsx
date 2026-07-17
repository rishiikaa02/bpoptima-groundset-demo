import rules from "../data/rules";

function PolicyRules(){

return(

<section className="section">

<h2
style={{
marginBottom:"35px",
textAlign:"center"
}}
>
Deterministic Policy Rules
</h2>

<div>

{rules.map((rule)=>(

<div
key={rule.id}
className="card"
style={{
marginBottom:"18px",
display:"flex",
justifyContent:"space-between"
}}
>

<span>{rule.rule}</span>

<span
style={{
color:"#22c55e",
fontWeight:"bold"
}}
>
{rule.status}
</span>

</div>

))}

</div>

</section>

)

}

export default PolicyRules;