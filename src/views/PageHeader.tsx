import Image, { type StaticImageData } from "next/image";
import { Mark } from "../lib";

export function PageHeader({ title, lead, image }: { title: React.ReactNode; lead?: string; image?: StaticImageData }) {
  return (
    <header className="relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+5rem)] sm:pb-24 sm:pt-[calc(var(--nav-h)+8rem)]">
      <div aria-hidden className="absolute inset-0 -z-10">
        {image && <Image src={image} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-[0.16] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />}
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_80%_at_80%_0%,#000,transparent)]" />
        <div className="page-hero-mark absolute -right-[10%] top-[8%] hidden h-[80%] w-[46%] sm:block"><Mark className="h-full w-full" /></div>
      </div>
      <div className="wrap relative z-10">
        <h1 className="ed-display enter max-w-[17ch] text-[clamp(2.7rem,8vw,8rem)]">
          {title}
        </h1>
        {lead && (
          <div className="enter mt-10 grid lg:mt-16 lg:grid-cols-12" style={{ ["--d" as string]: "160ms" }}>
            <p className="ed-body lg:col-span-5 lg:col-start-8">{lead}</p>
          </div>
        )}
      </div>
    </header>
  );
}
