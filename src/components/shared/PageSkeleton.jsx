export default function PageSkeleton() {
  return (
    <div className="wrap pt-10" role="status" aria-label="Loading">
      <div className="skeleton h-14 w-2/3 max-w-xl" />
      <div className="skeleton mt-4 h-6 w-1/2 max-w-md" />
      <div className="skeleton mt-8 aspect-[4/3] w-full md:aspect-[21/10]" />
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div className="skeleton aspect-[3/2]" />
        <div className="skeleton aspect-[3/2]" />
      </div>
    </div>
  );
}
