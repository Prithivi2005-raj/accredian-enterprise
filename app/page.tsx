import Hero from "./components/Hero";
import LeadForm from "./components/LeadForm";
import Stats from "./components/Stats";
import Clients from "./components/Clients";
import Edge from "./components/Edge";
import CAT from "./components/CAT";
import CTA from "./components/CTA";
import Testimonials from "./components/Testimonials";
import FAQs from "./components/FAQs";
import HowItWorks from "./components/HowItWorks";

export default function Home() {
  return (
    <main className="mt-16">
     <Hero />
<Stats />
<Clients />
<Edge />
<CAT />
<HowItWorks />
<FAQs />
<Testimonials />
<CTA />
<LeadForm />
    </main>
  );
}