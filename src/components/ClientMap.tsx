"use client";

import dynamic from "next/dynamic";
import { MapMarker } from "./FestivalMap";

const FestivalMap = dynamic(() => import("./FestivalMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse flex items-center justify-center">
      <span className="text-slate-400 dark:text-slate-500 font-semibold text-sm">지도를 불러오는 중...</span>
    </div>
  )
});

interface ClientMapProps {
  markers?: MapMarker[];
  singleMarker?: {
    lat: number;
    lng: number;
    title: string;
    place?: string;
  };
  zoom?: number;
}

export default function ClientMap(props: ClientMapProps) {
  return <FestivalMap {...props} />;
}
export type { MapMarker };
