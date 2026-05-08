import Image from "next/image";
import { FaBookmark, FaShare, FaStar, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import { getNewsById } from "@/lib/data";
import { BsArrowRight } from "react-icons/bs";

// metadata
export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  const news = await getNewsById(id);

  return {
    title: news?.title || "News Details",
    description: news?.details || "News Details",
  };
};

const NewsDetails = async ({ params }) => {
  const { id } = await params;
  const news = await getNewsById(id);

  if (!news) {
    return (
      <div className="flex justify-center items-center h-screen font-serif uppercase tracking-widest text-sm md:text-base px-4 text-center">
        Dispatch Not Found...
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12 transition-colors duration-700">
      <Link
        href="/"
        className="inline-flex items-center gap-2 mb-6 md:mb-8 font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] hover:text-[#b51212] transition-colors group"
      >
        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Return to Archives
      </Link>

      <article className="border-t-4 border-black dark:border-white/20 pt-6 md:pt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 md:mb-6 font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-red-700 dark:text-red-500 gap-2">
          <span className="bg-red-700/10 px-2 py-1 border border-red-700/20">
            {news?.category_id || "Unclassified"}
          </span>
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-500" />
            <span className="text-black dark:text-white">
              {news?.rating?.number || "0.0"}
            </span>
            <span className="opacity-50 ml-1">
              [{news?.rating?.badge || "DRAFT"}]
            </span>
          </div>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-black uppercase leading-none tracking-tighter text-[#b51212] mb-6 md:mb-10">
          {news?.title}
        </h1>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 md:py-6 border-y-2 border-black/10 dark:border-white/10 mb-6 md:mb-10 gap-4">
          <div className="flex items-center gap-3">
            {news?.author?.img && (
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-black dark:border-red-900">
                <Image
                  src={news.author.img}
                  alt={news.author.name || "Author"}
                  fill
                  className="object-cover grayscale"
                />
              </div>
            )}
            <div>
              <h4 className="font-serif font-black uppercase text-xs md:text-sm leading-none text-black dark:text-white">
                {news?.author?.name || "Anonymous Agent"}
              </h4>
              <p className="font-mono text-[9px] md:text-[10px] opacity-60 uppercase mt-1">
                Field Dispatch: {news?.author?.published_date || "Date Unknown"}
              </p>
            </div>
          </div>

          <div className="flex gap-4 text-lg md:text-xl text-black/40 dark:text-white/40">
            <FaShare className="cursor-pointer hover:text-red-700 transition-colors" />
            <FaBookmark className="cursor-pointer hover:text-red-700 transition-colors" />
          </div>
        </div>

        <div className="relative mb-10 md:mb-12">
          <div className="relative h-48 sm:h-64 md:h-80 lg:h-[550px] w-full border-2 border-black dark:border-white/10">
            <Image
              src={news?.image_url}
              alt={news?.title}
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              priority
            />
          </div>
          <div className="absolute -bottom-3 md:-bottom-4 right-3 md:right-6 bg-black text-white dark:bg-white dark:text-black font-mono text-[8px] md:text-[9px] px-3 py-1.5 uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-xl">
            Reference ID: {news?._id?.slice(-8) || "HIDDEN"}
          </div>
        </div>

        <div className="prose prose-sm md:prose-lg dark:prose-invert max-w-none">
          <p className="font-serif text-black dark:text-[#d4cbb3] leading-[1.7] md:leading-[1.8] text-base md:text-xl first-letter:text-5xl md:first-letter:text-7xl first-letter:font-bold first-letter:float-left first-letter:mr-2 md:first-letter:mr-4 first-letter:mt-1 md:first-letter:mt-2 first-letter:text-[#b51212] selection:bg-red-900 selection:text-white">
            {news?.details ||
              "The details of this transmission have been redacted or are currently unavailable."}
          </p>
        </div>
        <div className="mt-4 md:mt-5 bg-red-600/10 p-3 md:p-4 border border-red-600/20 text-center">
          <Link
            href={`/category/${news?.category_id || "01"}`}
            className="font-mono text-[13px] md:text-[15px] uppercase"
          >
            See Other News in this Category{" "}
            <BsArrowRight className="inline-block ml-1 md:ml-2" />
          </Link>
        </div>

        <div className="mt-12 md:mt-20 pt-6 md:pt-8 border-t-2 border-dotted border-black/20 dark:border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 opacity-40">
            <p className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest text-center md:text-left">
              End of Transmission // Dragon News Network
            </p>
            <div className="flex gap-1.5 md:gap-2">
              <div className="w-10 h-1 bg-black dark:bg-white" />
              <div className="w-3 h-1 bg-red-700" />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};

export default NewsDetails;
