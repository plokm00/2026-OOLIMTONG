// 방문 통계는 SiteAnalytics(Vercel Web Analytics)가 맡는다. 운영자 기기 제외는 /no-stats.
import SiteAnalytics from "../_components/site-analytics";

export const metadata = {
  title: "NINNIK KRAFT",
  description: "Ninnik Kraft and the Oollimtong project archive",
};

export default function EnglishLayout({ children }) {
  return (
    <html lang="en" data-sky="teal">
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
