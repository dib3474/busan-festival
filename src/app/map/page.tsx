import { Suspense } from "react";
import { fetchFestivals } from "@/utils/api";
import { Sparkles, MapPin } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import ClientMap from "@/components/ClientMap";

export const metadata: Metadata = {
  title: "축제 지도",
  description: "부산 전역에서 열리는 모든 축제의 위치를 인터랙티브 지도로 확인하고, 내 주변에서 가까운 축제 일정을 찾아보세요.",
};

export default async function MapPage() {
  const festivals = await fetchFestivals();

  // Map data to marker structures
  const markers = festivals
    .filter(item => item.LAT && item.LNG)
    .map(item => ({
      id: item.UC_SEQ,
      lat: item.LAT,
      lng: item.LNG,
      title: item.MAIN_TITLE,
      place: item.MAIN_PLACE || item.PLACE,
      imgUrl: item.MAIN_IMG_THUMB || item.MAIN_IMG_NORMAL
    }));

  return (
    <div className="flex-grow flex flex-col h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Split Screen Layout */}
      <div className="flex-grow flex flex-col md:flex-row min-h-0">
        
        {/* Sidebar list panel (scrollable) */}
        <div className="w-full md:w-80 lg:w-96 flex flex-col border-b md:border-b-0 md:border-r border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-800/40 flex-shrink-0 h-1/3 md:h-auto min-h-0">
          <div className="p-5 border-b border-slate-200/50 dark:border-slate-800/50 flex-shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400 font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Busan Map Guide
            </div>
            <h1 className="text-xl font-black text-slate-800 dark:text-white">부산 축제 한눈에 보기</h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              지도 상의 파란색 마커를 클릭하면 축제 요약 정보와 상세 안내 링크를 볼 수 있습니다.
            </p>
          </div>

          {/* Scrollable list of festivals with coordinates */}
          <div className="flex-grow overflow-y-auto p-4 space-y-3 min-h-0">
            {festivals
              .filter(item => item.LAT && item.LNG)
              .map((item) => (
                <Link
                  key={item.UC_SEQ}
                  href={`/festival/${item.UC_SEQ}`}
                  className="block p-3.5 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-brand-500/30 transition-all shadow-xs group"
                >
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1">
                    {item.MAIN_TITLE}
                  </h3>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-1">{item.USAGE_DAY_WEEK_AND_TIME || item.USAGE_DAY}</p>
                  <div className="flex items-center gap-1 mt-2 text-[10px] text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3 h-3 text-brand-500 flex-shrink-0" />
                    <span className="truncate">{item.MAIN_PLACE || item.PLACE}</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>

        {/* Leaflet Map panel (takes remaining space) */}
        <div className="flex-grow relative h-2/3 md:h-full min-h-0 bg-slate-50 dark:bg-slate-900">
          <Suspense fallback={
            <div className="w-full h-full bg-slate-100 dark:bg-slate-850 animate-pulse flex items-center justify-center">
              <span className="text-slate-400 dark:text-slate-500 font-semibold text-sm">지도를 초기화하는 중...</span>
            </div>
          }>
            <ClientMap markers={markers} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
