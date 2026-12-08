"use client";

// 전시가 끝났으면 children 대신 ended(예: '전시 종료' 표시)를 보여 준다.
// 페이지는 배포할 때 미리 만들어 두므로 날짜 판단은 방문자 브라우저에서 한다 — 처음에는 children을 그리고, 열린 뒤 오늘 날짜로 바꾼다.

import { useEffect, useState } from "react";
import { isEnded } from "./exhibition-period";

export default function EndedSwap({ period, ended, children = null }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDone(isEnded(period));
  }, [period]);
  return done ? ended : children;
}
