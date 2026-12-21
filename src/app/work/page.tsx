import { pageMeta } from "../../seo";
import { Work } from "../../views/Work";

export const metadata = pageMeta("/work");

export default function Page() {
  return <Work />;
}
