"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FestivalItem } from "@/types/festival";
import FestivalCard from "./FestivalCard";
import { Search, RotateCcw, X, SlidersHorizontal, ArrowUpDown, HelpCircle, Check, CheckSquare, Square } from "lucide-react";
import { getSeason, checkIsFree, checkIsBarrierFree } from "@/utils/api";

interface FestivalListProps {
  initialFestivals: FestivalItem[];
}

const SEASONS = ["봄", "여름", "가을", "겨울", "사계절"];

export default function FestivalList({ initialFestivals }: FestivalListProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL Query Params initial values
  const urlSearch = searchParams.get("search") || "";
  const urlGugun = searchParams.get("gugun") || "";

  // State
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [selectedGuguns, setSelectedGuguns] = useState<string[]>(
    urlGugun ? [urlGugun] : []
  );
  const [selectedSeasons, setSelectedSeasons] = useState<string[]>([]);
  const [priceFilter, setPriceFilter] = useState<"all" | "free" | "paid">("all");
  const [barrierFreeOnly, setBarrierFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"seq" | "alphabetical">("seq");
  const [visibleCount, setVisibleCount] = useState(12);

  // Sync state with URL params changes (e.g. when clicking district on home page and navigating to this page)
  useEffect(() => {
    if (urlSearch) setSearchQuery(urlSearch);
    if (urlGugun) setSelectedGuguns([urlGugun]);
  }, [urlSearch, urlGugun]);

  // Extract all unique districts (Gugun) from data
  const guguns = useMemo(() => {
    const list = initialFestivals.map((item) => item.GUGUN_NM.trim());
    return Array.from(new Set(list)).sort();
  }, [initialFestivals]);

  // Filter & Sort Logic
  const filteredFestivals = useMemo(() => {
    return initialFestivals
      .filter((item) => {
        // 1. Search Query (Title, Description, Place, Gugun)
        if (searchQuery.trim() !== "") {
          const query = searchQuery.toLowerCase();
          const titleMatch = item.MAIN_TITLE.toLowerCase().includes(query);
          const contentsMatch = item.ITEMCNTNTS.toLowerCase().includes(query);
          const placeMatch = item.PLACE.toLowerCase().includes(query) || item.MAIN_PLACE.toLowerCase().includes(query);
          const gugunMatch = item.GUGUN_NM.toLowerCase().includes(query);
          if (!titleMatch && !contentsMatch && !placeMatch && !gugunMatch) {
            return false;
          }
        }

        // 2. Gugun (District) Multi-select
        if (selectedGuguns.length > 0) {
          if (!selectedGuguns.includes(item.GUGUN_NM.trim())) {
            return false;
          }
        }

        // 3. Season Multi-select
        if (selectedSeasons.length > 0) {
          const itemSeason = getSeason(item);
          if (!selectedSeasons.includes(itemSeason)) {
            return false;
          }
        }

        // 4. Price (Free/Paid)
        if (priceFilter === "free") {
          if (!checkIsFree(item)) return false;
        } else if (priceFilter === "paid") {
          if (checkIsFree(item)) return false;
        }

        // 5. Barrier Free
        if (barrierFreeOnly) {
          if (!checkIsBarrierFree(item)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "alphabetical") {
          return a.MAIN_TITLE.localeCompare(b.MAIN_TITLE, "ko");
        }
        // Default: Sort by UC_SEQ
        return a.UC_SEQ - b.UC_SEQ;
      });
  }, [initialFestivals, searchQuery, selectedGuguns, selectedSeasons, priceFilter, barrierFreeOnly, sortBy]);

  // Reset all filters
  const handleReset = () => {
    setSearchQuery("");
    setSelectedGuguns([]);
    setSelectedSeasons([]);
    setPriceFilter("all");
    setBarrierFreeOnly(false);
    setSortBy("seq");
    setVisibleCount(12);
    // Clear URL params
    router.push("/festivals", { scroll: false });
  };

  // Toggle gugun selection
  const handleToggleGugun = (gugun: string) => {
    setSelectedGuguns((prev) =>
      prev.includes(gugun) ? prev.filter((g) => g !== gugun) : [...prev, gugun]
    );
    setVisibleCount(12);
  };

  // Toggle season selection
  const handleToggleSeason = (season: string) => {
    setSelectedSeasons((prev) =>
      prev.includes(season) ? prev.filter((s) => s !== season) : [...prev, season]
    );
    setVisibleCount(12);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filter Panel */}
      <div className="lg:col-span-1 flex flex-col gap-6 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 h-fit">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
          <span className="flex items-center gap-2 font-bold text-lg">
            <SlidersHorizontal className="w-5 h-5 text-brand-500" />
            상세 필터
          </span>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            초기화
          </button>
        </div>

        {/* Text Search Input (In Filter Panel for convenience) */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">검색어</label>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
              placeholder="축제 이름, 장소 등..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-brand-500 text-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Season selection */}
        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">개최 계절</label>
          <div className="flex flex-wrap gap-1.5">
            {SEASONS.map((season) => {
              const active = selectedSeasons.includes(season);
              return (
                <button
                  key={season}
                  onClick={() => handleToggleSeason(season)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-brand-500 text-white border-brand-500 shadow-sm"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {season}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price toggle */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">이용 요금</label>
          <div className="grid grid-cols-3 gap-1 bg-slate-50 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {(["all", "free", "paid"] as const).map((mode) => {
              const active = priceFilter === mode;
              const labels = { all: "전체", free: "무료", paid: "유료" };
              return (
                <button
                  key={mode}
                  onClick={() => {
                    setPriceFilter(mode);
                    setVisibleCount(12);
                  }}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                    active
                      ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-xs border border-slate-200/50 dark:border-slate-700/50"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  }`}
                >
                  {labels[mode]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Barrier-Free toggle */}
        <button
          onClick={() => {
            setBarrierFreeOnly(!barrierFreeOnly);
            setVisibleCount(12);
          }}
          className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
            barrierFreeOnly
              ? "bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-400"
              : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-bold flex items-center gap-1">
              장애인 배리어 프리
            </span>
            <span className="text-[10px] opacity-85">장애인 화장실, 휠체어 대여 등 지원</span>
          </div>
          {barrierFreeOnly ? (
            <CheckSquare className="w-5 h-5 flex-shrink-0" />
          ) : (
            <Square className="w-5 h-5 flex-shrink-0" />
          )}
        </button>

        {/* District selection */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            부산 지역구 ({selectedGuguns.length} 선택)
          </label>
          <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto pr-1 border border-slate-100 dark:border-slate-700/60 rounded-xl p-2 bg-slate-50 dark:bg-slate-900">
            {guguns.map((gugun) => {
              const active = selectedGuguns.includes(gugun);
              return (
                <button
                  key={gugun}
                  onClick={() => handleToggleGugun(gugun)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer text-left ${
                    active
                      ? "bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span>{gugun}</span>
                  {active && <Check className="w-3.5 h-3.5 text-brand-500" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Results Panel */}
      <div className="lg:col-span-3 flex flex-col gap-6">
        {/* Results Metadata & Sorter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            검색 결과: <strong className="text-slate-800 dark:text-slate-100 font-bold">{filteredFestivals.length}</strong>개 축제
          </span>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-sm border-none text-slate-600 dark:text-slate-300 font-medium outline-none cursor-pointer"
            >
              <option value="seq">기본 정렬 (고유번호 순)</option>
              <option value="alphabetical">이름 순 (가나다 순)</option>
            </select>
          </div>
        </div>

        {/* Selected Filter Tags Row */}
        {(selectedGuguns.length > 0 || selectedSeasons.length > 0 || priceFilter !== "all" || barrierFreeOnly || searchQuery) && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 mr-1.5">활성 필터:</span>
            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                검색어: &quot;{searchQuery}&quot;
                <X className="w-3 h-3 cursor-pointer hover:text-slate-900 dark:hover:text-white" onClick={() => setSearchQuery("")} />
              </span>
            )}
            {selectedSeasons.map((season) => (
              <span key={season} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                {season}
                <X className="w-3 h-3 cursor-pointer hover:text-slate-900 dark:hover:text-white" onClick={() => handleToggleSeason(season)} />
              </span>
            ))}
            {priceFilter !== "all" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                {priceFilter === "free" ? "무료" : "유료"}
                <X className="w-3 h-3 cursor-pointer hover:text-slate-900 dark:hover:text-white" onClick={() => setPriceFilter("all")} />
              </span>
            )}
            {barrierFreeOnly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                배리어 프리
                <X className="w-3 h-3 cursor-pointer hover:text-slate-900 dark:hover:text-white" onClick={() => setBarrierFreeOnly(false)} />
              </span>
            )}
            {selectedGuguns.map((gugun) => (
              <span key={gugun} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                {gugun}
                <X className="w-3 h-3 cursor-pointer hover:text-slate-900 dark:hover:text-white" onClick={() => handleToggleGugun(gugun)} />
              </span>
            ))}
          </div>
        )}

        {/* Results Grid */}
        {filteredFestivals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 text-center px-4">
            <HelpCircle className="w-14 h-14 text-slate-300 dark:text-slate-600 mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-1">일치하는 축제가 없습니다.</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm leading-relaxed">
              검색어를 변경하거나 필터 항목을 재설정하여 축제를 탐색해 보세요.
            </p>
            <button
              onClick={handleReset}
              className="mt-6 px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold transition-all shadow-md shadow-brand-600/10 cursor-pointer text-sm"
            >
              필터 전체 초기화
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFestivals.slice(0, visibleCount).map((item) => (
              <FestivalCard key={item.UC_SEQ} item={item} />
            ))}
          </div>
        )}

        {/* Show More Button */}
        {filteredFestivals.length > visibleCount && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-8 py-3.5 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer text-sm"
            >
              더 많은 축제 보기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
