"use client";

// 방문 통계: Vercel Web Analytics(쿠키·DB를 쓰지 않는다). 페이지별 방문 수는 Vercel 프로젝트 화면의 Analytics 탭에서 본다.
// 운영자 기기는 /no-stats 페이지에서 한 번 눌러 두면 이 브라우저의 방문이 통계에 잡히지 않는다.
import { Analytics } from "@vercel/analytics/next";

export const NO_STATS_KEY = "ninnik-no-stats";

export function isStatsDisabled() {
  try {
    return window.localStorage.getItem(NO_STATS_KEY) === "1";
  } catch {
    return false;
  }
}

function beforeSend(event) {
  return isStatsDisabled() ? null : event;
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
