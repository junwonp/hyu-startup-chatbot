const SITE_URL = "https://startup.hanyang.ac.kr/";

// The real site now sends X-Frame-Options: SAMEORIGIN, so it can no longer be
// embedded in an iframe. A captured screenshot stands in as the backdrop.
const App = () => (
  <main className="demo">
    <img
      className="demo__backdrop"
      src="/startup-hanyang.jpg"
      alt="한양대학교 창업지원단 홈페이지 화면"
    />
    <a className="demo__badge" href={SITE_URL} target="_blank" rel="noreferrer">
      챗봇 데모 화면 · 실제 사이트 열기 ↗
    </a>
  </main>
);

export default App;
