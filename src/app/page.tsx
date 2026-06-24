import Link from "next/link";
import Image from "next/image";
import { fetchFestivals } from "@/utils/api";
import { Search, Calendar, MapPin, ShieldAlert, Sparkles, ChevronRight, HelpCircle } from "lucide-react";

export default async function Home() {
  const festivals = await fetchFestivals();
  
  // Highlight top 3 festivals (e.g., Firework, Sea, Sand, or first three if not found)
  const highlightTitles = ["부산불꽃축제", "부산바다축제", "해운대모래축제"];
  let highlights = festivals.filter(item => 
    highlightTitles.some(title => item.MAIN_TITLE.includes(title))
  );
  
  if (highlights.length === 0) {
    highlights = festivals.slice(0, 3);
  }

  const popularDistricts = [
    { name: "해운대구", desc: "모래축제 & 빛축제의 명소", color: "from-blue-600 to-cyan-500", image: "https://images.unsplash.com/photo-1578059085816-52c6f17e0892?w=500&auto=format&fit=crop&q=80" },
    { name: "수영구", desc: "불꽃축제 & 광안대교 오션뷰", color: "from-indigo-600 to-purple-500", image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=500&auto=format&fit=crop&q=80" },
    { name: "영도구", desc: "수국꽃이 피어나는 태종대", color: "from-emerald-600 to-teal-500", image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=500&auto=format&fit=crop&q=80" },
    { name: "중구", desc: "광복로 트리축제 & 자갈치시장", color: "from-amber-600 to-rose-500", image: "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=500&auto=format&fit=crop&q=80" },
  ];

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-tr from-slate-900 via-slate-900 to-brand-950 text-white overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/10 w-80 h-80 bg-accent-500/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            부산광역시 공식 축제 오픈 API 연동
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
            바다와 빛의 도시, <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-accent-200 bg-clip-text text-transparent">
              부산의 축제
            </span>
            를 한곳에서
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
            세계적인 해운대 모래축제부터 밤하늘을 수놓는 불꽃축제까지, <br className="hidden sm:inline" />
            지금 진행 중이거나 다가올 활기찬 축제 소식을 만나보세요.
          </p>

          {/* Search Box Form */}
          <form action="/festivals" method="GET" className="w-full max-w-2xl">
            <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl">
              <div className="flex-grow flex items-center gap-2 px-3 py-2 text-slate-300">
                <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <input
                  type="text"
                  name="search"
                  placeholder="축제 이름, 장소 또는 키워드를 입력하세요..."
                  className="w-full bg-transparent border-none text-white placeholder-slate-400 outline-none text-base"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-semibold transition-colors duration-200 shadow-md shadow-brand-600/15 cursor-pointer text-center flex items-center justify-center gap-1"
              >
                축제 검색
              </button>
            </div>
          </form>

          {/* Core Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-slate-400 text-sm">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-lg">{festivals.length}개</span> 등록된 축제
            </div>
            <div className="w-1.5 h-1.5 bg-slate-700 rounded-full hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-lg">16개</span> 구군 단위 정보
            </div>
            <div className="w-1.5 h-1.5 bg-slate-700 rounded-full hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-lg">100%</span> 실시간 정보
            </div>
          </div>
        </div>
      </section>

      {/* Featured / Highlight Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">부산의 대표 축제 하이라이트</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">놓쳐선 안 될 부산의 상징적이고 화려한 메인 축제를 확인해 보세요.</p>
          </div>
          <Link
            href="/festivals"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline hover:gap-1.5 transition-all"
          >
            전체 축제 보러가기
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {festivals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-center bg-white dark:bg-slate-800/40">
            <ShieldAlert className="w-12 h-12 text-amber-500 mb-4" />
            <p className="font-semibold text-slate-700 dark:text-slate-300">축제 데이터를 불러오지 못했습니다.</p>
            <p className="text-slate-500 text-sm mt-1">공공 API 서버 상태가 원활하지 않을 수 있습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item) => (
              <Link
                key={item.UC_SEQ}
                href={`/festival/${item.UC_SEQ}`}
                className="group flex flex-col bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-700/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <Image
                    src={item.MAIN_IMG_NORMAL}
                    alt={item.MAIN_TITLE}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute top-4 left-4 bg-brand-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    {item.GUGUN_NM}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-2 block">
                    {item.PLACE}
                  </span>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1">
                    {item.MAIN_TITLE}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 flex-grow">
                    {item.TITLE || item.SUBTITLE || "부산에서 펼쳐지는 특별한 축제에 참가해 즐거운 추억을 쌓아보세요."}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {item.USAGE_DAY_WEEK_AND_TIME || item.USAGE_DAY}
                    </span>
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 rounded-md font-medium">
                      {item.USAGE_AMOUNT || "무료"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Popular Districts Grid */}
      <section className="bg-slate-100/60 dark:bg-slate-900/40 py-20 px-4 sm:px-6 lg:px-8 w-full border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight">주요 지역구별 축제 탐색</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3">가장 유명한 축제가 열리는 부산의 구군을 클릭해 관련 행사를 빠르게 검색해 보세요.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDistricts.map((district) => (
              <Link
                key={district.name}
                href={`/festivals?gugun=${encodeURIComponent(district.name)}`}
                className="relative h-64 rounded-3xl overflow-hidden group shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                {/* Background Image */}
                <Image
                  src={district.image}
                  alt={district.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex flex-col justify-end">
                  <h3 className="text-2xl font-bold mb-1">{district.name}</h3>
                  <p className="text-xs text-slate-300">{district.desc}</p>
                  
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-400 group-hover:text-brand-300">
                    축제 리스트 보기
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* App Features & Accessibility Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video lg:aspect-square w-full rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
              alt="Community Festival"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Absolute badge */}
            <div className="absolute bottom-6 left-6 p-6 glass rounded-2xl shadow-lg max-w-xs">
              <span className="font-extrabold text-brand-600 dark:text-brand-400 text-lg block mb-1">Barrier-Free</span>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">휠체어 리프트 대여, 장애인 주차장 및 수어 통역이 제공되는 교통약자 배려 축제 필터를 지원합니다.</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-extrabold tracking-tight leading-tight">
              더욱 정확하고 편리하게 <br />
              부산을 경험하는 방식
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              부산축제 모아는 오픈 API 데이터를 정제하여 깔끔한 인터페이스로 제공합니다. 
              시기에 맞춰 계절 필터링과 지역 필터링을 조율하고, 인터랙티브 지도를 통해 내 주변 축제가 어디서 열리는지 직관적으로 확인할 수 있습니다.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="font-bold text-base mb-1">실시간 지도 연동</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Leaflet 오픈맵을 연동하여 별도 로그인 없이 축제 위치 마커와 세부 경로 확인 가능.</p>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="font-bold text-base mb-1">상세한 교통/요금 안내</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">대중교통 버스/지하철 노선과 상세한 입장료 정보를 가독성 높은 표 형식으로 정리.</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/festivals"
                className="px-6 py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold shadow-md shadow-brand-600/10 transition-colors cursor-pointer"
              >
                축제 검색하러 가기
              </Link>
              <Link
                href="/map"
                className="px-6 py-3.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl font-bold transition-colors cursor-pointer"
              >
                지도에서 찾기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
