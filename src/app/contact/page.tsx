import { pageMeta } from "../../seo";
import { Contact } from "../../views/Contact";

export const metadata = pageMeta("/contact");

export default function Page() {
  return <Contact />;
}
