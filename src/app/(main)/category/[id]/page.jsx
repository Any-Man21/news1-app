import LeftSideBar from "@/components/shared/homepage/news/LeftSideBar";
import NewsCard from "@/components/shared/homepage/news/NewsCard";
import RightSideBar from "@/components/shared/homepage/news/RightSideBar";

async function getCategories() {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return await data.data;
}

async function getNewsByCategoryId(category_id) {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${category_id}`,
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return await data.data;
}

const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;
  console.log(id);
  const categories = await getCategories();
  console.log(categories.news_category);
  const news = await getNewsByCategoryId(id);
  console.log(news);
  return (
    <div>
      <div className="grid grid-cols-12 gap-4 mt-4 md:mt-8 text-center container mx-auto px-4 md:px-6">
        <div className="col-span-12 md:col-span-3">
          <LeftSideBar categories={categories} activeId={id} />
        </div>
        <div className="font-bold text-lg col-span-12 md:col-span-6">
          News By Category
          <div>
            {news.length > 0 ? (
              news.map((n) => <NewsCard key={n._id} news={n} />)
            ) : (
              <div className="flex flex-col items-center justify-center p-6 md:p-10 border border-black/20 dark:border-[#3d332d] rounded-sm bg-[#f4f1ea] dark:bg-[#1a1817] text-center group transition-all duration-500 hover:border-red-700">
                <div className="text-3xl md:text-4xl mb-3 md:mb-4 animate-pulse grayscale group-hover:grayscale-0 transition-all">
                  🕵️
                </div>

                <h3 className="font-serif text-lg md:text-xl font-black uppercase tracking-tighter text-black dark:text-[#d4cbb3]">
                  The Ledger is Blank
                </h3>

                <p className="font-serif italic text-xs md:text-sm text-black/70 dark:text-[#d4cbb3]/60 mt-1 md:mt-2 max-w-[250px]">
                  &quot;No evidence found in this sector. The shadows are keeping
                  their secrets... for now.&quot;
                </p>

                <div className="w-12 h-1 bg-red-700 mt-3 md:mt-4 opacity-50 transition-all duration-700 group-hover:w-24 md:group-hover:w-32" />

                <span className="mt-4 md:mt-6 font-mono text-[7px] md:text-[8px] uppercase tracking-widest opacity-30">
                  Ref: Void_Signal_000
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="col-span-12 md:col-span-3">
          <RightSideBar />
        </div>
      </div>
    </div>
  );
};

export default NewsCategoryPage;
