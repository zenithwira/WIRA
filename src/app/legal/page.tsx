import { pageMeta } from "../../seo";
import { Legal } from "../../views/Legal";

export const metadata = pageMeta("/legal");

export default function Page() {
  return <Legal />;
}
