# 한양대학교 창업지원단 챗봇

창업지원단 홈페이지(startup.hanyang.ac.kr)의 공지사항을 크롤링해 답변하는 RAG 챗봇.

| 폴더 | 내용 |
|---|---|
| `backend/crawler`, `backend/hysu-crawler` | 공지사항 크롤링 |
| `backend/textify` | 공지 이미지 OCR(텍스트 추출) |
| `backend/chroma` | 벡터 DB(Chroma) API |
| `backend/chat` | 세션·메시지 API, OpenAI 기반 응답 생성 |
| `backend/*` (그 외) | Firebase 설정, 배포, 에러 리포트, 좋아요 |
| `frontend/` | 홈페이지에 iframe으로 삽입되는 챗봇 위젯 (React) |
| `demo-page/` | 창업지원단 홈페이지 위에 챗봇을 띄워 보는 미리보기 페이지 (React) |
| `docs/` | API 명세와 GCP 인프라 설계 |

`demo-page/`는 원래 별도 레포(`chatbot-demo-page`)였고, 커밋 기록은 merge로 보존되어 있다.

## 상태

- `demo-page/`만 관리한다. Vite + React 최신 버전이며, push하면 Vercel(`orca-demo.vercel.app`)로 자동 배포된다.
- `backend/`와 `frontend/`는 2023년 12월 시점의 **보관용 사본**이다. 의존성을 갱신하지 않으며, 오래된 패키지의 알려진 취약점이 남아 있다.
  - 모든 패키지가 회사 공용 패키지 `@orca.ai/pulse`에 의존하는데, npm에서 내려가서 지금은 `npm install`과 빌드가 되지 않는다.
  - 실제 운영 중인 함수는 회사 GCP 프로젝트에 따로 배포된 것이고, 이 레포에서 배포하지 않는다.
