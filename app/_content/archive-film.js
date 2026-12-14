// 17인 목록 페이지 맨 위 — 단체 사진을 누르면 재생되는 작업기록 영상(유튜브)과 챕터 바로가기.
// 챕터 시작 시각은 유튜브 설명란의 챕터와 같게 맞춘다(초 단위).
// 2026-12-15 자막판(1VR9LmjMSKU): 팀 크레딧 뒤 타이틀이 뜨는 순간(49.9·210.5·506.0·617.5·731.4초)을 올림한 값.

export const archiveFilm = {
  youtubeId: "1VR9LmjMSKU",
  title: "울림통–변주 작업기록",
  titleEn: "THE MAKING OF OOLIMTONG-VARIATION",
  poster: "/artist-media/group-photo.webp",
  posterAlt: "대형 울림통 앞에 모인 시민작가와 가족들",
  posterWidth: 1840,
  posterHeight: 874,
  chapters: [
    { start: 0, title: "1–10회차 제작과정", still: "/artist-media/archive-film/ch1.webp" },
    { start: 50, title: "고리 팀, 코아", still: "/artist-media/archive-film/ch2.webp" },
    { start: 211, title: "네모 팀, 합주", still: "/artist-media/archive-film/ch3.webp" },
    { start: 506, title: "미로 팀, 나리움", still: "/artist-media/archive-film/ch4.webp" },
    { start: 618, title: "11회차 기록", still: "/artist-media/archive-film/ch5.webp" },
    { start: 732, title: "깜짝 공상 인터뷰", still: "/artist-media/archive-film/ch6.webp" },
  ],
};
