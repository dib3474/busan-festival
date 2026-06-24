import { FestivalItem, FestivalResponse } from "../types/festival";

// Clean brackets like (한,영, 중간,중번,일) from title
export function cleanTitle(title: string): string {
  return title.replace(/\s*\(.*\)\s*/g, "").trim();
}

// Extract season from date strings
export function getSeason(item: FestivalItem): string {
  const dateStr = `${item.USAGE_DAY_WEEK_AND_TIME} ${item.USAGE_DAY} ${item.ITEMCNTNTS}`;
  
  // Find all month numbers (1 to 12) followed by 월 or dot separator
  const monthRegex = /\b([1-9]|1[0-2])\s*월/g;
  const dotMonthRegex = /\b\d{4}\.\s*([1-9]|1[0-2])\./g;
  const simpleMonthRegex = /\b([1-9]|1[0-2])\./g;

  const matches: number[] = [];
  
  let match;
  while ((match = monthRegex.exec(dateStr)) !== null) {
    matches.push(parseInt(match[1]));
  }
  while ((match = dotMonthRegex.exec(dateStr)) !== null) {
    matches.push(parseInt(match[1]));
  }
  
  if (matches.length === 0) {
    // Try simple dot month
    const datePart = `${item.USAGE_DAY_WEEK_AND_TIME} ${item.USAGE_DAY}`;
    let dotMatch;
    while ((dotMatch = simpleMonthRegex.exec(datePart)) !== null) {
      matches.push(parseInt(dotMatch[1]));
    }
  }

  // Deduplicate matches
  const uniqueMonths = Array.from(new Set(matches));

  if (uniqueMonths.length > 0) {
    // Map to seasons based on months
    // Spring: 3, 4, 5
    // Summer: 6, 7, 8
    // Autumn: 9, 10, 11
    // Winter: 12, 1, 2
    const seasons = new Set<string>();
    uniqueMonths.forEach(m => {
      if (m >= 3 && m <= 5) seasons.add("봄");
      else if (m >= 6 && m <= 8) seasons.add("여름");
      else if (m >= 9 && m <= 11) seasons.add("가을");
      else if (m === 12 || m === 1 || m === 2) seasons.add("겨울");
    });
    
    // Return primary season or default
    if (seasons.has("여름")) return "여름";
    if (seasons.has("봄")) return "봄";
    if (seasons.has("가을")) return "가을";
    if (seasons.has("겨울")) return "겨울";
  }

  // Fallbacks by keywords in text
  if (dateStr.includes("여름") || dateStr.includes("바다") || dateStr.includes("해수욕장")) return "여름";
  if (dateStr.includes("가을") || dateStr.includes("불꽃") || dateStr.includes("단풍")) return "가을";
  if (dateStr.includes("겨울") || dateStr.includes("빛축제") || dateStr.includes("트리")) return "겨울";
  if (dateStr.includes("봄") || dateStr.includes("벚꽃") || dateStr.includes("수확")) return "봄";

  return "사계절"; // Default fallback
}

// Check if festival is free
export function checkIsFree(item: FestivalItem): boolean {
  const amount = item.USAGE_AMOUNT.trim();
  if (!amount || amount === "" || amount.includes("무료")) {
    return true;
  }
  return false;
}

// Check if festival is barrier-free (wheelchair, helper dog, disabled-friendly)
export function checkIsBarrierFree(item: FestivalItem): boolean {
  const rm = item.MIDDLE_SIZE_RM1 || "";
  return (
    rm.includes("장애인") ||
    rm.includes("휠체어") ||
    rm.includes("보조견") ||
    rm.includes("시각장애인") ||
    rm.includes("리프트") ||
    rm.includes("접근 가능")
  );
}

// Helper to normalize items
export function normalizeFestival(item: FestivalItem): FestivalItem {
  return {
    ...item,
    MAIN_TITLE: cleanTitle(item.MAIN_TITLE),
    // Fallback images if API returns broken/placeholder images
    MAIN_IMG_NORMAL: item.MAIN_IMG_NORMAL || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80",
    MAIN_IMG_THUMB: item.MAIN_IMG_THUMB || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&auto=format&fit=crop&q=80",
  };
}

export async function fetchFestivals(): Promise<FestivalItem[]> {
  const serviceKey = process.env.BUSAN_FESTIVAL_API_KEY || "";
  const API_URL = `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=${serviceKey}&pageNo=1&numOfRows=100&resultType=json`;

  try {
    const res = await fetch(API_URL, {
      next: { revalidate: 3600 }, // Cache for 1 hour
      headers: {
        "Accept": "application/json",
      }
    });

    if (!res.ok) {
      throw new Error(`API fetch failed with status: ${res.status}`);
    }

    const data: FestivalResponse = await res.json();
    
    if (!data.getFestivalKr || !data.getFestivalKr.item) {
      console.warn("Invalid API structure, using empty array", data);
      return [];
    }

    return data.getFestivalKr.item.map(normalizeFestival);
  } catch (error) {
    console.error("Error fetching festivals:", error);
    return [];
  }
}
