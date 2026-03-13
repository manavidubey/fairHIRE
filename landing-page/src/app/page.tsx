import { SideNavigation } from "@/components/layout/SideNavigation";
import { Hero } from "@/components/sections/Hero";
import { ProblemSpace } from "@/components/sections/ProblemSpace";
import { ProductOverview } from "@/components/sections/ProductOverview";
import { ApplicantExperience } from "@/components/sections/ApplicantExperience";
import { RecruiterExperience } from "@/components/sections/RecruiterExperience";
import { FairHiring } from "@/components/sections/FairHiring";
import { HiringIntelligence } from "@/components/sections/HiringIntelligence";
import { EmbeddedIntelligence } from "@/components/sections/AIEmbedded";
import { WorkflowTimeline } from "@/components/sections/WorkflowTimeline";
import { AdminDashboard } from "@/components/sections/AdminDashboard";
import { Differentiators } from "@/components/sections/Differentiators";
import { CTAFooter } from "@/components/sections/CTAFooter";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-row bg-background">
      <SideNavigation />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-20">
        <Hero />
        <ProblemSpace />
        <ProductOverview />
        <ApplicantExperience />
        <RecruiterExperience />
        <FairHiring />
        <HiringIntelligence />
        <EmbeddedIntelligence />
        <WorkflowTimeline />
        <AdminDashboard />
        <Differentiators />
        <CTAFooter />
      </div>
    </main>
  );
}
