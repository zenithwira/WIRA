import { pageMeta } from "../../seo";
import { About } from "../../views/About";

export const metadata = pageMeta("/about");

export default function Page() {
  return <About />;
}
