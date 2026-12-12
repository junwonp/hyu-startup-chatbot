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
