import Link from "next/link";
import Image from "next/image";
import { FestivalItem } from "@/types/festival";
import { Calendar, MapPin, Sparkles, CheckCircle, Info } from "lucide-react";
import { getSeason, checkIsFree, checkIsBarrierFree } from "@/utils/api";

interface FestivalCardProps {
  item: FestivalItem;
}

export default function FestivalCard({ item }: FestivalCardProps) {
  const season = getSeason(item);
  const isFree = checkIsFree(item);
  const isBarrierFree = checkIsBarrierFree(item);

  // Map season to colors
  const seasonColors: Record<string, string> = {
    봄: "bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 border-pink-100 dark:border-pink-900/30",
    여름: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-100 dark:border-blue-900/30",
    가을: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-100 dark:border-amber-900/30",
    겨울: "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 border-slate-200 dark:border-slate-700/50",
    사계절: "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 border-teal-100 dark:border-teal-900/30",
  };

  return (
    <Link
      href={`/festival/${item.UC_SEQ}`}
      className="group flex flex-col bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-700/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
        <Image
          src={item.MAIN_IMG_THUMB || item.MAIN_IMG_NORMAL}
          alt={item.MAIN_TITLE}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* District Badge */}
        <div className="absolute top-3 left-3 px-3 py-1 bg-slate-900/80 backdrop-blur-xs text-white text-xs font-semibold rounded-full shadow-xs">
          {item.GUGUN_NM}
        </div>
      </div>

      {/* Contents */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Badges Row */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${seasonColors[season] || seasonColors["사계절"]}`}>
            {season}
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${
            isFree 
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900/30" 
              : "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border-purple-100 dark:border-purple-900/30"
          }`}>
            {isFree ? "무료" : "유료"}
          </span>
          {isBarrierFree && (
            <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/30 flex items-center gap-0.5">
              <Sparkles className="w-2.5 h-2.5 animate-pulse" />
              배리어 프리
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1 mb-1.5">
          {item.MAIN_TITLE}
        </h3>

        {/* Subtitle / Slogan */}
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed flex-grow">
          {item.TITLE || item.SUBTITLE || "부산에서 잊지 못할 아름다운 추억을 함께 만들어 보세요."}
        </p>

        {/* Metadata Details */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 space-y-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{item.USAGE_DAY_WEEK_AND_TIME || item.USAGE_DAY || "일정은 상세정보 참조"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{item.PLACE || item.MAIN_PLACE}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
