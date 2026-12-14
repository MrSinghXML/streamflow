import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Calculator } from "@/components/Calculator";
import { Pipeline } from "@/components/Pipeline";
import { AuditPreview } from "@/components/AuditPreview";
import { DeptMatrix } from "@/components/DeptMatrix";
import { Intake } from "@/components/Intake";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Calculator />
        <Pipeline />
        <AuditPreview />
        <DeptMatrix />
        <Intake />
      </main>
      <Footer />
    </>
  );
}
