# vweb-motion-graphic

브이웹(V WEB) 소개 + 딩딩파파.com 사례로 **관리자 로그인 후 사이트에서 직접 수정하는 기능**을 안내하는 모션그래픽 영상.

- 결과물: `out/vweb_motion.mp4` (1920×1080 · 30fps · 1분 45초 · 무음)
- 30초 버전: `out/vweb_motion_30s.mp4` — 수정기능 위주 별도 연출 (훅 → 수정모드 · 글자 · 이미지 · 대표번호 → 링크 · 슬라이드 · 매장 → 저장 → 아웃트로)
- 구성: 인트로 → 브이웹 소개 → STEP 01~07(로그인 · 수정모드 · 글자 · 이미지 · 대표번호 · 링크 · 슬라이드/게시판) → 안전장치·저장 → 관리자 페이지 → 아웃트로
- 세일즈웍스 버전: `out/salesworks_motion.mp4` (41초, 모션블러) — 훅(흩어진 알림·엑셀) → 로고 → 01 자동 수집 · 02 중복·재문의 · 03 담당자·진행상태 · 04 상담 기록 · 05 캘린더 · 06 성과 현황 → 그 밖에 → 아웃트로. 앱 화면은 가림 처리된 예시 데이터로 재구성(실고객 정보 없음)

## 구조
| 경로 | 내용 |
|---|---|
| `video/index.html` · `style.css` · `main.js` | 장면 마크업 + GSAP 타임라인 (`window.__seek(t)`로 프레임 단위 제어) |
| `video/short.html` · `short.css` · `short.js` | 30초 버전 |
| `video/sw.html` · `sw.css` · `sw.js` | 세일즈웍스 버전 |
| `video/lib.js` | 공용 유틸 (타이핑 · 커서 · 와이프 등) |
| `assets/` | 사이트 캡처 크롭 · 프로젝트 카드 · 클라이언트 로고 |
| `fonts/` | SUIT · Pretendard · Montserrat · Poppins (OFL) |
| `scripts/render.mjs` | 로컬 서버 → Playwright 프레임 캡처 → ffmpeg 인코딩 |
| `scripts/capture.mjs` | 사이트 전체 페이지 캡처 |

## 렌더
```bash
npm install
npx playwright install chromium   # 브라우저 없을 때
npm run render                    # out/vweb_motion.mp4 생성 (ffmpeg 필요)
npm run snap -- 12 43.5 60        # 특정 시점 스틸 → out/snaps/
npm run render:short              # 30초 버전 → out/vweb_motion_30s.mp4
npm run snap:short -- 5 20        # 30초 버전 스틸 → out/snaps_short/
npm run render:sw -- --mblur=4    # 세일즈웍스 → out/salesworks_motion.mp4 (--mblur=N: N배 프레임 캡처 후 섞어 모션블러)
npm run snap:sw -- 9.8 21.8       # 세일즈웍스 스틸 → out/snaps_sw/
```
문구·타이밍은 `video/main.js`의 각 장면 함수(S1~S14)에서 수정. 30초 버전은 `video/short.js`의 장면 함수(A~E)에서 수정. 세일즈웍스는 `video/sw.js`의 A~E, 앱 예시 데이터는 상단 `BASE`·`NEW` 배열.
