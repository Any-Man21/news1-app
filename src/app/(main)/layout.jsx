import BreakingNews from "@/components/shared/BreakingNews";
import Footer from "@/components/shared/Footer";
import Header from "@/components/shared/Header";
import MobileTabs from "@/components/shared/MobileTabs";
import { getStories } from "@/lib/news";

export default function MainLayout({ children }) {
  const breaking = getStories()
    .filter((s) => ["Just now", "1 hour ago", "2 hours ago"].includes(s.ago))
    .slice(0, 5)
    .map(({ slug, title, ago }) => ({ slug, title, ago }));

  return (
    <>
      <a href="#content" className="btn fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <BreakingNews items={breaking} />
      <main id="content" className="min-h-[60vh]">{children}</main>
      <Footer />
      <MobileTabs />
    </>
  );
}
