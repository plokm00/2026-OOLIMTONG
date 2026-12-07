// 방명록(artist-guestbook.js)의 모양 — 작가 개인 페이지와 17인 목록 페이지가 같은 방명록을 쓰므로 한곳에 둔다.
// 색 변수(--xp-navy·--xp-blue·--xp-dim)는 각 페이지 CSS의 :root 에 있다.

export const GUESTBOOK_CSS = `
  .xp-guest .xp-h2 { margin-bottom:6px; }
  .og-sub { margin:0 0 18px; color:var(--xp-dim); font-size:15px; line-height:1.6; word-break:keep-all; }
  .og-card { position:relative; padding:14px; background:#eef6fc; border-radius:14px 8px 16px 6px; }
  .og-line { display:grid; grid-template-columns:84px minmax(0,1fr); gap:10px 14px; align-items:end; }
  .og-line input { min-width:0; padding:10px 2px 8px; border:0; border-bottom:1px solid #9fbedb; border-radius:0; background:transparent; color:var(--xp-navy); font:inherit; font-size:16px; outline:none; }
  .og-line input:focus { border-bottom-color:var(--xp-blue); box-shadow:0 1px 0 var(--xp-blue); }
  .og-line input::placeholder { color:#9db3c9; }
  .og-line .og-send { grid-column:1 / -1; padding:12px 18px; }
  @media (min-width:560px) { .og-line { grid-template-columns:120px minmax(0,1fr) auto; } .og-line .og-send { grid-column:auto; } }
  .og-send { flex:0 0 auto; padding:10px 18px; border:0; border-radius:8px 4px 9px 3px; background:var(--xp-navy); color:#fff; font:inherit; font-size:15px; font-weight:700; cursor:pointer; transition:transform .15s ease, opacity .15s ease; }
  .og-send:disabled { opacity:.35; cursor:default; }
  .og-send:not(:disabled):active { transform:scale(.95); }
  .og-del { font-style:normal; margin-left:8px; }
  .og-del button { padding:0; margin-left:10px; border:0; background:none; color:var(--xp-blue); font:inherit; font-size:11.5px; font-weight:700; text-decoration:underline; text-underline-offset:2px; cursor:pointer; }
  .og-del button:only-child { margin-left:0; }
  .og-del button.og-fix { margin-left:0; }
  .og-edit { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
  .og-edit input { flex:1 1 180px; min-width:0; padding:6px 9px; border:1px solid #b9d6ec; border-radius:6px; background:#fff; color:var(--xp-navy); font:inherit; font-size:15px; }
  .og-edit input.og-edit-name { flex:0 0 84px; width:84px; }
  .og-edit button { padding:5px 10px; border:0; border-radius:6px; background:var(--xp-blue); color:#fff; font:inherit; font-size:12.5px; font-weight:700; cursor:pointer; }
  .og-edit button[type="button"] { background:none; color:var(--xp-dim); padding:5px 4px; }
  .og-edit button:disabled { opacity:.5; cursor:default; }
  .xp-guest-trap { position:absolute; left:-9999px; width:1px; height:1px; opacity:0; }
  .xp-guest-notice { margin:8px 0 0; color:var(--xp-blue); font-size:13px; }
  .og-empty { margin:26px 0 0; color:var(--xp-dim); font-size:15px; line-height:1.7; text-align:center; }
  .og-wall { display:flex; flex-wrap:wrap; align-items:flex-start; gap:10px 8px; margin:26px 0 0; padding:0; list-style:none; }
  .og-wall li { max-width:100%; padding:11px 15px 9px; background:#eaf4fb; }
  .og-wall li.is-deep { background:#dcedf9; }
  .og-wall li p { margin:0; color:var(--xp-navy); font-size:15.5px; line-height:1.55; word-break:keep-all; overflow-wrap:anywhere; }
  .og-wall li span { display:block; margin-top:4px; color:var(--xp-dim); font-size:11.5px; }
  .og-wall li.is-fresh { animation:og-pop .5s cubic-bezier(.2,1.4,.4,1); }
  @keyframes og-pop { from { opacity:0; transform:scale(.6) translateY(10px); } to { opacity:1; transform:none; } }
  @media (prefers-reduced-motion:reduce) { .og-wall li.is-fresh { animation:none; } }
`;
