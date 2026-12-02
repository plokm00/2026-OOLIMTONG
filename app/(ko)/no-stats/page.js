import NoStatsPage from "../../_components/no-stats-page";

export const metadata = {
  title: "이 기기 방문 통계",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <NoStatsPage />;
}
