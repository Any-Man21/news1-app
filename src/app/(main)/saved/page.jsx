import SavedList from "@/components/news/SavedList";

export const metadata = { title: "Saved stories" };

export default function SavedPage() {
  return (
    <div className="wrap max-w-4xl pt-8 md:pt-12">
      <h1 className="headline text-4xl md:text-5xl">Saved stories</h1>
      <p className="mt-3 text-lg text-muted">Your reading list is kept on this device.</p>
      <SavedList />
    </div>
  );
}
