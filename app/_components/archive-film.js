"use client";

// 17인 목록 페이지 맨 위 — 단체 사진에 영상 제목을 얹은 표지. 누르면 그 자리에서 유튜브 작업기록 영상이 재생된다.
// 아래 챕터 스틸 여섯 장을 누르면 그 챕터부터 재생된다(이미 재생 중이면 그 시각으로 건너뛴다).
// 유튜브 플레이어는 누르기 전까지 불러오지 않는다 — 페이지가 가볍고, 재생 전에는 유튜브 쿠키도 붙지 않는다.

import { useEffect, useRef, useState } from "react";

const YT_ORIGIN = "https://www.youtube-nocookie.com";

const CSS = `
  .xf { margin:0 0 48px; }
  .xf-stage { position:relative; background:var(--xp-soft); }
  .xf-poster { position:relative; display:block; width:100%; margin:0; padding:0; border:0; background:none; font:inherit; color:inherit; text-align:left; cursor:pointer; }
  /* 영상과 같은 16:9로 — 단체 사진(1840×874)의 양옆을 조금씩 잘라 낸다 */
  .xf-pic { position:relative; display:block; }
  /* 합성 안내 — 사진 왼쪽 아래 구석에 작게 얹는다(재생하면 표지와 함께 가려진다) */
  .xf-pic-note { position:absolute; left:0; bottom:0; padding:28px 14px 8px 10px; background:radial-gradient(130% 150% at 0% 100%, rgba(13,11,48,.78) 0%, rgba(13,11,48,.5) 45%, rgba(13,11,48,0) 78%); color:#fff; font-size:9.5px; line-height:1.4; letter-spacing:-.01em; text-shadow:0 1px 4px rgba(0,0,0,.5); word-break:keep-all; }
  @media (min-width:560px) { .xf-pic-note { padding:40px 24px 3.4% 2.6%; font-size:11px; } }
  .xf-poster img { display:block; width:100%; height:auto; aspect-ratio:16 / 9; object-fit:cover; object-position:50% 50%; }
  .xf-poster:focus-visible { outline:3px solid var(--xp-blue); outline-offset:3px; }
  /* 제목 — 휴대폰에서는 사진 아래 남색 띠, 넓은 화면에서는 사진 오른쪽 아래(발치)에 얹는다 */
  .xf-cap { display:flex; align-items:center; gap:12px; padding:12px 14px 13px; background:var(--xp-navy); color:#fff; }
  .xf-play { position:relative; flex:none; width:40px; height:40px; border:1.5px solid #fff; border-radius:50%; }
  .xf-play::after { content:""; position:absolute; left:50%; top:50%; margin:-7px 0 0 -4px; border-style:solid; border-width:7px 0 7px 12px; border-color:transparent transparent transparent #fff; }
  .xf-titles { display:flex; flex-direction:column; gap:4px; min-width:0; }
  .xf-ko { font-family:'Museum Classic','Noto Sans KR',sans-serif; font-weight:700; font-size:19px; line-height:1.2; letter-spacing:-.01em; word-break:keep-all; }
  .xf-ko br { display:none; }
  .xf-en { font-size:9.5px; font-weight:700; letter-spacing:.14em; opacity:.85; }
  @media (min-width:560px) {
    .xf-cap { position:absolute; right:0; bottom:0; left:0; justify-content:flex-end; gap:16px; padding:22% 3.2% 3.4%; background:radial-gradient(120% 90% at 100% 100%, rgba(13,11,48,.82) 0%, rgba(13,11,48,.5) 34%, rgba(13,11,48,0) 62%); text-shadow:0 1px 10px rgba(0,0,0,.35); pointer-events:none; }
    .xf-titles { align-items:flex-end; text-align:right; }
    .xf-ko { font-size:clamp(20px, 3.4vw, 31px); line-height:1.16; }
    .xf-ko br { display:inline; }
    .xf-en { font-size:clamp(8.5px, 1.25vw, 11.5px); }
    .xf-play { order:1; width:clamp(42px, 6.4vw, 58px); height:clamp(42px, 6.4vw, 58px); border-width:2px; transition:background .2s ease; }
    .xf-play::after { margin:-9px 0 0 -5px; border-width:9px 0 9px 15px; }
  }
  @media (hover:hover) and (pointer:fine) { .xf-poster:hover .xf-play { background:rgba(255,255,255,.22); } }
  /* 재생하면 표지 크기 그대로 그 위에 플레이어를 얹는다 — 페이지가 늘었다 줄었다 하지 않는다 */
  .xf-frame { position:absolute; inset:0; z-index:1; background:#000; }
  .xf-frame iframe { position:absolute; inset:0; display:block; width:100%; height:100%; border:0; }

  /* 챕터 바로가기 */
  .xf-chapters { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:14px 8px; margin:18px 0 0; padding:0; list-style:none; }
  .xf-ch { display:block; width:100%; margin:0; padding:0; border:0; background:none; font:inherit; color:inherit; text-align:left; cursor:pointer; }
  .xf-ch img { display:block; width:100%; height:auto; aspect-ratio:16 / 9; object-fit:cover; background:var(--xp-soft); border-bottom:3px solid transparent; transition:border-color .2s ease, opacity .2s ease; }
  /* 시각과 구간 설명을 한 줄로 — 설명은 사진 아래 'AI 합성' 안내 문구와 같은 모양 */
  .xf-ch-meta { display:block; margin-top:5px; color:var(--xp-dim); font-size:9.5px; line-height:1.5; word-break:keep-all; }
  /* 휴대폰에서는 사진 안 합성 안내와 같은 크기(9.5px), 넓은 화면에서는 11.5px */
  @media (min-width:560px) { .xf-ch-meta { margin-top:6px; font-size:11.5px; line-height:1.6; } }
  .xf-ch-time { margin-right:5px; color:var(--xp-blue); font-weight:700; font-variant-numeric:tabular-nums; }
  .xf-ch[aria-current="true"] img { border-bottom-color:var(--xp-blue); }
  .xf-ch[aria-current="true"] .xf-ch-title { color:var(--xp-navy); }
  .xf-ch:focus-visible { outline:2px solid var(--xp-blue); outline-offset:3px; }
  @media (hover:hover) and (pointer:fine) { .xf-ch:hover img { opacity:.82; } .xf-ch:hover .xf-ch-title { color:var(--xp-blue); } }
  @media (min-width:760px) {
    .xf { margin-bottom:64px; }
    .xf-chapters { grid-template-columns:repeat(6, minmax(0,1fr)); gap:10px; margin-top:20px; }
  }
`;

const clock = (sec) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

export default function ArchiveFilm({ film }) {
  const { youtubeId, chapters } = film;
  const [src, setSrc] = useState(null);
  const [active, setActive] = useState(null);
  const frameRef = useRef(null);
  const iframeRef = useRef(null);

  const send = (func, args = []) => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), YT_ORIGIN);
  };

  const play = (index) => {
    const start = chapters[index]?.start ?? 0;
    setActive(index);
    if (!src) {
      const params = new URLSearchParams({
        autoplay: "1",
        start: String(start),
        rel: "0",
        playsinline: "1",
        enablejsapi: "1",
        origin: window.location.origin,
      });
      setSrc(`${YT_ORIGIN}/embed/${youtubeId}?${params}`);
    } else {
      send("seekTo", [start, true]);
      send("playVideo");
    }
    frameRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  // 재생 위치를 받아 지금 보고 있는 챕터에 표시한다.
  useEffect(() => {
    if (!src) return undefined;
    const onMessage = (event) => {
      if (event.origin !== YT_ORIGIN || event.source !== iframeRef.current?.contentWindow) return;
      let data;
      try {
        data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      const time = data?.info?.currentTime;
      if (typeof time !== "number") return;
      let index = 0;
      chapters.forEach((chapter, i) => {
        if (time + 0.5 >= chapter.start) index = i;
      });
      setActive(index);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [src, chapters]);

  useEffect(() => {
    if (src) frameRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [src]);

  const listen = () => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YT_ORIGIN);
  };

  return (
    <section className="xf" aria-label={`작업기록 영상 — ${film.title}`}>
      <style>{CSS}</style>
      <div className="xf-stage" ref={frameRef}>
        {src ? (
          <div className="xf-frame">
            <iframe
              ref={iframeRef}
              src={src}
              title={`${film.title} (${film.titleEn})`}
              onLoad={listen}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share"
              allowFullScreen
            />
          </div>
        ) : null}
        <button
          type="button"
          className="xf-poster"
          onClick={() => play(0)}
          aria-label={`${film.title} 영상 재생`}
          aria-hidden={src ? "true" : undefined}
          tabIndex={src ? -1 : undefined}
        >
            <span className="xf-pic">
              <img src={film.poster} alt={film.posterAlt} width={film.posterWidth} height={film.posterHeight} />
              <span className="xf-pic-note">※ 촬영에 함께하지 못한 4인은 AI를 활용해 합성하였습니다.</span>
            </span>
            <span className="xf-cap">
              <span className="xf-play" aria-hidden="true" />
              <span className="xf-titles">
                <span className="xf-ko">
                  울림통–변주
                  <br /> 작업기록
                </span>
                <span className="xf-en">{film.titleEn}</span>
              </span>
            </span>
        </button>
      </div>

      <ol className="xf-chapters" aria-label="챕터 바로가기">
        {chapters.map((chapter, i) => (
          <li key={chapter.start}>
            <button type="button" className="xf-ch" onClick={() => play(i)} aria-current={active === i ? "true" : undefined}>
              <img src={chapter.still} alt="" width="480" height="270" loading="lazy" />
              <span className="xf-ch-meta">
                <span className="xf-ch-time">{clock(chapter.start)}</span>
                <span className="xf-ch-title">{chapter.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
