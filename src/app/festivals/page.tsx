import { Suspense } from "react";
import { fetchFestivals } from "@/utils/api";
import FestivalList from "@/components/FestivalList";
import { Sparkles } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "축제 탐색",
  description: "부산광역시 16개 구군의 다양한 축제를 계절별, 이용요금별, 무장애(배리어 프리) 편의시설별로 다채롭게 검색하고 필터링해 보세요.",
};

// Skeleton loading layout for Suspense boundary
function ListSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Filter Sidebar Skeleton */}
      <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 h-96 animate-pulse" />
      {/* Main Grid Skeleton */}
      <div className="lg:col-span-3 flex flex-col gap-6">
        <div className="h-14 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-80 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function FestivalsPage() {
  // Fetch data on the Server
  const festivals = await fetchFestivals();

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Title Header */}
      <div className="flex flex-col gap-2 mb-12">
        <div className="inline-flex items-center gap-1 text-xs text-brand-600 dark:text-brand-400 font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 animate-spin text-brand-500" style={{ animationDuration: "3s" }} />
          Busan Festival Search
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">부산 축제 전체 탐색</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl">
          공공데이터를 실시간 연동하여 제공하는 부산 전역의 다채로운 축제들을 검색해 보세요. 
          지역, 개최 시기, 무료 요금, 그리고 배리어 프리 여부로 쉽고 상세하게 걸러낼 수 있습니다.
        </p>
      </div>

      {/* Interactive List (Suspense is required because of useSearchParams) */}
      <Suspense fallback={<ListSkeleton />}>
        <FestivalList initialFestivals={festivals} />
      </Suspense>
    </div>
  );
}
