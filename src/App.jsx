import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import UploadCard from "./components/UploadCard";
import Processing from "./components/Processing";
import ExtractedFields from "./components/ExtractedFields";
import PolicyRules from "./components/PolicyRules";
import DecisionCard from "./components/DecisionCard";
import AuditTrail from "./components/AuditTrail";
import Stakeholders from "./components/Stakeholders";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar />
      <Hero />
      <Timeline />
      <UploadCard />
      <Processing />
      <ExtractedFields />
      <PolicyRules />
      <DecisionCard />
      <AuditTrail />
      <Stakeholders />
      <Footer />
    </div>
  );
}

export default App;