"use client";

import { useEffect, useState } from "react";
import { NO_STATS_KEY, isStatsDisabled } from "./site-analytics";

export default function NoStatsPage() {
  const [disabled, setDisabled] = useState(null);

  useEffect(() => {
    setDisabled(isStatsDisabled());
  }, []);

  function update(next) {
    try {
      if (next) window.localStorage.setItem(NO_STATS_KEY, "1");
      else window.localStorage.removeItem(NO_STATS_KEY);
    } catch {}
    setDisabled(isStatsDisabled());
  }

  const button = {
    font: "inherit",
    padding: "12px 20px",
    borderRadius: 8,
    border: "1px solid #888",
    background: "transparent",
    color: "inherit",
    cursor: "pointer",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 16,
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 420 }}>
        <h1 style={{ fontSize: 22, marginBottom: 12 }}>이 기기 방문 통계</h1>
        <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
          {disabled === null ? "확인 중…" : disabled ? "꺼짐 — 이 기기의 방문은 세지 않습니다" : "켜짐 — 이 기기의 방문도 셉니다"}
        </p>
        <p style={{ fontSize: 14, opacity: 0.7, marginBottom: 24 }}>
          브라우저마다 따로 저장됩니다. 방문 기록을 지우면 다시 켜집니다.
        </p>
        {disabled === false && (
          <button type="button" style={button} onClick={() => update(true)}>
            이 기기 통계 끄기
          </button>
        )}
        {disabled === true && (
          <button type="button" style={button} onClick={() => update(false)}>
            다시 켜기
          </button>
        )}
      </div>
    </main>
  );
}
