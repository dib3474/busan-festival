import Link from "next/link";
import { Sparkles, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 border-t border-slate-800 py-12 px-4 mt-auto">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & About */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-1.5 bg-brand-600 text-white rounded-lg">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">부산축제 모아</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              부산광역시의 아름다운 바다와 산, 그리고 도심 속에서 열리는 사계절 다채로운 축제 소식을 가장 빠르게 전해드립니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">바로가기</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors duration-200">홈으로</Link>
              </li>
              <li>
                <Link href="/festivals" className="hover:text-white transition-colors duration-200">축제 전체 탐색</Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-white transition-colors duration-200">축제 지도 보기</Link>
              </li>
            </ul>
          </div>

          {/* Data Credit */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">데이터 출처</h3>
            <div className="flex items-start gap-2 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
              <div>
                <p>본 서비스는 공공데이터포털의 부산광역시 축제 정보를 활용하여 제작되었습니다.</p>
                <a
                  href="https://www.data.go.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 font-medium mt-2 transition-colors"
                >
                  공공데이터포털 바로가기
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-xs text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Busan Fest Moa. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors font-semibold">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
