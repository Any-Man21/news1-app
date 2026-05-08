import Image from "next/image";
import Link from "next/link";
import { FaBookmark, FaShare } from "react-icons/fa";
import { GiBoltEye } from "react-icons/gi";

const NewsCard = ({ news }) => {
  if (!news) return null;
  return (
    <div className="group mt-5 mb-12 md:mb-16 border-b-2 border-black/10 dark:border-white/10 pb-8 md:pb-12 transition-all duration-500 mx-2 md:mx-0">
      <div className="flex justify-between items-center bg-slate-600 p-3 md:p-4 border-2 border-black dark:border-[#3d332d] mb-1">
        <div className="flex gap-2 md:gap-3 items-center">
          <div className="relative p-1 border border-black/30 rounded-full bg-white/10">
            <Image
              src={news?.author?.img || "/placeholder-detective.png"}
              alt={news?.author?.name || "Anonymous Informant"}
              width={35}
              height={35}
              className="rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 w-8 h-8 md:w-[45px] md:h-[45px]"
            />
          </div>
          <div className="flex flex-col">
            <h2 className="font-serif font-black uppercase text-[10px] md:text-xs tracking-widest text-white">
              {news?.author?.name || "Anonymous Informant"}
            </h2>
            <p className="font-mono text-[9px] md:text-[10px] text-white/70 uppercase">
              {news?.author?.published_date || "Date Redacted"}
            </p>
          </div>
        </div>
        <div className="flex gap-3 md:gap-4 text-base md:text-lg text-white">
          <FaShare className="cursor-pointer hover:text-red-400 transition-colors" />
          <FaBookmark className="cursor-pointer hover:text-red-400 transition-colors" />
        </div>
      </div>

      <div className="py-6 md:py-8 px-4 md:px-6 border-x-2 border-black dark:border-[#3d332d] bg-slate-500 transition-colors duration-700">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none text-[#b51212] drop-shadow-sm group-hover:italic transition-all">
          {news.title}
        </h2>
      </div>

      <div className="relative overflow-hidden border-2 border-black dark:border-[#3d332d]">
        <div className="relative h-48 sm:h-56 md:h-64 lg:h-[450px] w-full">
          <Image
            src={news.image_url}
            alt={news.title}
            fill
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
          />
          <div className="absolute top-3 md:top-6 right-3 md:right-6 bg-red-700 text-white font-mono text-[9px] md:text-[10px] px-2 md:px-3 py-1 rotate-6 md:rotate-12 border-2 border-white shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-500">
            CASE FILE #{news?._id?.slice(-5).toUpperCase() || "REDACTED"}
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8 border-x-2 border-b-2 border-black dark:border-[#3d332d] bg-slate-400 shadow-[inset_0_0_50px_rgba(0,0,0,0.1)]">
        <p className="font-serif text-black leading-relaxed text-base md:text-lg first-letter:text-4xl md:first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-2 md:first-letter:mr-3 first-letter:mt-1 first-letter:text-red-900">
          {news?.details?.length > 200 ? (
            <>
              {news.details.slice(0, 200)}...
              <Link href={`/news/${news._id}`}>
                <span className="block mt-4 md:mt-6 font-black uppercase text-[9px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] text-red-900 cursor-pointer hover:underline">
                  Read Full Dispatch ➔
                </span>
              </Link>
            </>
          ) : (
            news?.details ||
            "No further details are available for this case file."
          )}
        </p>
        <p className="text-xs mt-2 md:mt-3">
          <small> {news.total_view} views</small>
          <GiBoltEye className="inline-block ml-2 text-lg" />
        </p>

        <div className="mt-8 md:mt-10 pt-4 border-t border-black/20 flex flex-col md:flex-row justify-between items-start md:items-center text-[8px] md:text-[9px] font-mono uppercase text-black/60 tracking-widest gap-2">
          <span>ID: {news._id}</span>

          <div className="flex items-center gap-1 md:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-800 animate-ping"></span>
            <span>Secure Transmission</span>
            <span className="w-1.5 h-1.5 rounded-full bg-red-800 animate-ping"></span>
            <span>
              Case File #{news?._id?.slice(-5).toUpperCase() || "REDACTED"}
            </span>
          </div>
        </div>
        <div className="mt-4 md:mt-5">
          <span className="font-bold text-sm text-black/80">
            Rating: {news?.rating?.number || "N/A"}
            <span className="text-yellow-500 text-xs ml-2">
              {"★".repeat(Math.round(news?.rating?.number || 0))}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
