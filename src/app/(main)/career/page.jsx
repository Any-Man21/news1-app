import CareersPage from "./CarrerClient";
import { SITE } from "@/lib/site";

const description = `Open roles at ${SITE.name}.`;
export const metadata = { title: "Careers", description, openGraph: { title: `Careers at ${SITE.name}`, description } };

export default function Page() {
  return <CareersPage />;
}
