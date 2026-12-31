import AboutPage from "./AboutClient";

const description = "Independent since 1826. How The Dragon News works, and where it came from.";
export const metadata = { title: "About us", description, openGraph: { title: "About The Dragon News", description } };

export default function Page() {
  return <AboutPage />;
}
