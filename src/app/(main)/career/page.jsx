import CareersPage from "./CarrerClient";

const description = "Open roles at The Dragon News.";
export const metadata = { title: "Careers", description, openGraph: { title: "Careers at The Dragon News", description } };

export default function Page() {
  return <CareersPage />;
}
