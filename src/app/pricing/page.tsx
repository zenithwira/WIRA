import { pageMeta } from "../../seo";
import { Pricing } from "../../views/Pricing";

export const metadata = pageMeta("/pricing");

export default function Page() {
  return <Pricing />;
}
