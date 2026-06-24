import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchFestivals } from "@/utils/api";
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Globe, 
  Bus, 
  CircleDollarSign, 
  Sparkles, 
  ChevronLeft, 
  Map, 
  Navigation,
  Accessibility
} from "lucide-react";
import { getSeason, checkIsFree, checkIsBarrierFree } from "@/utils/api";
import ClientMap from "@/components/ClientMap";

interface Props {
  params: Promise<{ id: string }>;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const festivals = await fetchFestivals();
  const item = festivals.find((f) => f.UC_SEQ.toString() === id);

  if (!item) {
    return {
      title: "축제를 찾을 수 없습니다"
    };
  }

  return {
    title: item.MAIN_TITLE,
    description: item.TITLE || item.SUBTITLE || `${item.MAIN_TITLE} 상세 안내입니다. 기간: ${item.USAGE_DAY_WEEK_AND_TIME || item.USAGE_DAY}, 장소: ${item.PLACE}`,
    openGraph: {
      title: `${item.MAIN_TITLE} | 부산축제 모아`,
      description: item.TITLE || item.SUBTITLE || `${item.MAIN_TITLE}의 상세 소개, 일정, 교통편 및 위치 안내입니다.`,
      images: [
        {
          url: item.MAIN_IMG_NORMAL,
          alt: item.MAIN_TITLE
        }
      ]
    }
  };
}

export default async function FestivalDetailPage({ params }: Props) {
  const { id } = await params;
  const festivals = await fetchFestivals();
  const item = festivals.find((f) => f.UC_SEQ.toString() === id);

  if (!item) {
    notFound();
  }

  const season = getSeason(item);
  const isFree = checkIsFree(item);
  const isBarrierFree = checkIsBarrierFree(item);

  // Direction Links
  const kakaoDirectionUrl = `https://map.kakao.com/link/to/${encodeURIComponent(item.MAIN_TITLE)},${item.LAT},${item.LNG}`;
  const naverDirectionUrl = `https://map.naver.com/index.nhn?slng=${item.LNG}&slat=${item.LAT}&elng=${item.LNG}&elat=${item.LAT}&etext=${encodeURIComponent(item.MAIN_TITLE)}&menu=route`;

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
      {/* Back button */}
      <Link
        href="/festivals"
        className="inline-flex items-center gap-1 text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 text-sm font-semibold mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        전체 리스트로 돌아가기
      </Link>

      {/* Main Image Header Banner */}
      <div className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-slate-800/50 mb-8 bg-slate-100 dark:bg-slate-800">
        <Image
          src={item.MAIN_IMG_NORMAL}
          alt={item.MAIN_TITLE}
          fill
          sizes="(max-width: 1024px) 100vw, 1000px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col justify-end">
          <span className="inline-flex w-fit px-3 py-1 bg-brand-600 text-white text-xs font-bold rounded-full mb-3 shadow-md">
            {item.GUGUN_NM}
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            {item.MAIN_TITLE}
          </h1>
          {item.SUBTITLE && (
            <p className="text-slate-200 text-sm sm:text-base font-medium mt-1 opacity-90">{item.SUBTITLE}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Story Description */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-slate-700/60 shadow-xs">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-700/60">
              <Sparkles className="w-5 h-5 text-brand-500" />
              축제 상세 소개
            </h2>
            
            {item.TITLE && (
              <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 mb-4 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border-l-4 border-brand-500">
                &ldquo;{item.TITLE}&rdquo;
              </h3>
            )}

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-light">
              {item.ITEMCNTNTS}
            </p>
          </div>

          {/* Traffic/Directions and accessibility */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-slate-700/60 shadow-xs">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-700/60">
              <Bus className="w-5 h-5 text-brand-500" />
              찾아오시는 길 & 대중교통
            </h2>
            <div className="flex flex-col gap-4 text-sm">
              <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                {item.TRFC_INFO || "상세 교통 정보는 등록되어 있지 않습니다."}
              </p>
              
              {/* Maps Links */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                <a
                  href={kakaoDirectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 bg-yellow-400 text-amber-950 rounded-xl text-xs font-bold hover:bg-yellow-300 transition-colors shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  카카오맵 길찾기
                </a>
                <a
                  href={naverDirectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-500 transition-colors shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  네이버지도 길찾기
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Specs / Map widget */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Quick Stats Grid */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/60 dark:border-slate-700/60 shadow-xs">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-700/60">
              축제 핵심 정보
            </h3>
            
            <dl className="space-y-4">
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  축제 일정
                </dt>
                <dd className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.USAGE_DAY_WEEK_AND_TIME || item.USAGE_DAY || "상세 일정 참조"}
                </dd>
              </div>

              <div className="flex flex-col gap-1">
                <dt className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  개최 장소
                </dt>
                <dd className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.MAIN_PLACE || item.PLACE}
                  <span className="block text-xs text-slate-400 font-normal mt-0.5">{item.ADDR1 || item.ADDR2}</span>
                </dd>
              </div>

              <div className="flex flex-col gap-1">
                <dt className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <CircleDollarSign className="w-3.5 h-3.5 text-slate-400" />
                  이용 요금
                </dt>
                <dd className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.USAGE_AMOUNT || "무료"}
                </dd>
              </div>

              {item.CNTCT_TEL && (
                <div className="flex flex-col gap-1">
                  <dt className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    문의 전화
                  </dt>
                  <dd className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    <a href={`tel:${item.CNTCT_TEL}`} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {item.CNTCT_TEL}
                    </a>
                  </dd>
                </div>
              )}

              {item.HOMEPAGE_URL && (
                <div className="flex flex-col gap-1">
                  <dt className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-slate-400" />
                    웹사이트
                  </dt>
                  <dd className="text-sm font-semibold text-brand-600 dark:text-brand-400 truncate">
                    <a
                      href={item.HOMEPAGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-0.5"
                    >
                      공식 홈페이지 바로가기
                    </a>
                  </dd>
                </div>
              )}

              {item.MIDDLE_SIZE_RM1 && (
                <div className="flex flex-col gap-1 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                  <dt className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Accessibility className="w-3.5 h-3.5 text-slate-400" />
                    편의 시설 및 장애인 편의
                  </dt>
                  <dd className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700/50 leading-relaxed font-medium">
                    {item.MIDDLE_SIZE_RM1}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Leaflet Widget */}
          {item.LAT && item.LNG && (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200/60 dark:border-slate-700/60 shadow-xs flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                  <Map className="w-4 h-4 text-brand-500" />
                  위치 확인
                </h3>
                <span className="text-[10px] text-slate-400 font-medium">위도: {item.LAT.toFixed(4)} 경도: {item.LNG.toFixed(4)}</span>
              </div>
              <div className="h-64 w-full rounded-2xl overflow-hidden relative bg-slate-50 dark:bg-slate-900">
                <ClientMap
                  singleMarker={{
                    lat: item.LAT,
                    lng: item.LNG,
                    title: item.MAIN_TITLE,
                    place: item.MAIN_PLACE || item.PLACE
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
