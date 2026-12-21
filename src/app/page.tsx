import Hero from "../components/Hero";
import Story from "../components/Story";
import { pageMeta } from "../seo";
import { Approach } from "../views/Approach";
import { CtaBand } from "../views/CtaBand";
import { CapabilitiesTeaser } from "../views/home/CapabilitiesTeaser";
import { Statement } from "../views/home/Statement";
import { WorkTeaser } from "../views/home/WorkTeaser";

export const metadata = pageMeta("/");

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <WorkTeaser />
      <CapabilitiesTeaser />
      <Story />
      <Approach />
      <CtaBand />
    </>
  );
}
