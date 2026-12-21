import { pageMeta } from "../../seo";
import { Capabilities } from "../../views/Capabilities";

export const metadata = pageMeta("/capabilities");

export default function Page() {
  return <Capabilities />;
}
