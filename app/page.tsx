import About from "@/components/About";
import CaseOverlay from "@/components/CaseOverlay";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Loader from "@/components/Loader";
import Manifesto from "@/components/Manifesto";
import PortfolioEffects from "@/components/PortfolioEffects";
import ProjectRibbon from "@/components/ProjectRibbon";
import ProjectStage from "@/components/ProjectStage";
import Services from "@/components/Services";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Toolkit from "@/components/Toolkit";
import WorksRing from "@/components/WorksRing";

export default function Home() {
  return (
    <>
      <Loader />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Manifesto />
        <FeaturedProjects />
        <ProjectRibbon />
        <WorksRing />
        <ProjectStage />
        <Toolkit />
        <Services />
      </main>
      <SiteFooter />
      <CaseOverlay />
      <PortfolioEffects />
    </>
  );
}
