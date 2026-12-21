import { Link } from "../lib";

export const metadata = { title: "Page not found | WIRA Digital Studio", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section grid min-h-[70svh] place-items-center pt-[calc(var(--nav-h)+4rem)] text-center">
      <div className="wrap">
        <h1 className="h-display text-5xl">That page doesn&apos;t exist.</h1>
        <Link to="/" className="btn btn-primary mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
