import AboutPage from "./AboutClient";
import { SITE } from "@/lib/site";

const description = `Independent since 1826. How ${SITE.name} works, and where it came from.`;
export const metadata = { title: "About us", description, openGraph: { title: `About ${SITE.name}`, description } };

export default function Page() {
  return <AboutPage />;
}
