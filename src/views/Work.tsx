import { ForzaFeature, KorvenFeature, MeridianFeature } from "../components/work/Features";
import { Arrow, Link, Reveal } from "../lib";
import { PageHeader } from "./PageHeader";

export function Work() {
  return (
    <>
      <PageHeader
        title={
          <>
            Three websites. <span className="serif font-normal text-silver">Built to be explored.</span>
          </>
        }
        lead="Manufacturing websites designed and built by WIRA, together with the product experiences inside them. Each one is live — open it and use it."
      />
      <section className="pb-[var(--space-section)]" aria-label="Projects">
        <div className="wrap space-y-[clamp(5rem,9vw,9rem)]">
          <MeridianFeature />
          <ForzaFeature />
          <KorvenFeature />
          <Reveal className="work-sep flex flex-col items-start justify-between gap-6 pt-12 sm:flex-row sm:items-center">
            <p className="ed-h3 max-w-xl">Want to try the customizers yourself?</p>
            <Link to="/capabilities#experiences" className="btn btn-ghost">
              Open the interactive experiences <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
