// 전시 기간 글("2026.11.21.(토) ~ 11.28.(토)")에서 끝나는 날을 읽어 이미 끝났는지 판단한다.
// 17인 목록·작가 개인 페이지·전시장소 지도가 함께 쓴다. "상설전시"처럼 날짜가 없으면 끝나지 않은 것으로 본다.

// 끝나는 날 다음 날 0시(한국 시각)의 타임스탬프 — 그 시각부터 '전시 종료'로 표시한다.
export function periodEndsAt(period) {
  const text = period || "";
  const year = Number(text.match(/\b(20\d{2})\./)?.[1]);
  const days = [...text.matchAll(/(?<!\d)(\d{1,2})\.(\d{1,2})(?=\.)/g)];
  if (!year || !days.length) return null;
  const [, month, day] = days[days.length - 1];
  // 한국 시각 다음 날 0시 = 그날 15시(UTC)
  return Date.UTC(year, Number(month) - 1, Number(day), 15);
}

export function isEnded(period, now = Date.now()) {
  const end = periodEndsAt(period);
  return end !== null && now >= end;
}
