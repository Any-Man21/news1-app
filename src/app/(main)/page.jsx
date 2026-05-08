import LeftSideBar from "@/components/shared/homepage/news/LeftSideBar";
import NewsCard from "@/components/shared/homepage/news/NewsCard";
import RightSideBar from "@/components/shared/homepage/news/RightSideBar";
import { getCategories, getNewsByCategoryId } from "@/lib/data";
import Image from "next/image";

// async function getCategories() {
//   const res = await fetch(
//     "https://openapi.programming-hero.com/api/news/categories",
//   );
//   const data = await res.json();
//   if (!res.ok) {
//     throw new Error("Failed to fetch data");
//   }
//   return await data.data;
// }

// async function getNewsByCategoryId(category_id) {
//   const res = await fetch(
//     `https://openapi.programming-hero.com/api/news/category/${category_id}`,
//   );
//   const data = await res.json();
//   if (!res.ok) {
//     throw new Error("Failed to fetch data");
//   }
//   return await data.data;
// }

export default async function Home({ params }) {
  const categories = await getCategories();
  console.log(categories.news_category);

  const news = await getNewsByCategoryId("01");
  console.log(news);

  return (
    <div className="grid grid-cols-12 gap-4 mt-4 md:mt-8 text-center container mx-auto px-4 md:px-6">
      <div className="col-span-12 md:col-span-3">
        <LeftSideBar categories={categories} activeId={"01"} />
      </div>
      <div className="font-bold text-lg col-span-12 md:col-span-6">
        News By Category
        <div>
          {news.map((n) => {
            return <NewsCard key={n._id} news={n} />;
          })}
        </div>
      </div>
      <div className="col-span-12 md:col-span-3">
        <RightSideBar />
      </div>
    </div>
  );
}
