# OBOL — One Bite One Line

바이브코딩 입문자를 위한 MVP 프로젝트. 아카데미 수상 영화 속 명대사 20선을 무작위로 보여주는 명언수첩 웹앱입니다.

**개발자:** Sso

---

## 프로젝트 소개

**OBOL(One Bite One Line)**은 영화 한 줄이 하루의 영감이 되길 바라는 콘셉트의 정적 웹앱입니다. 편지지 카드 위에 영어 원문과 한국어 번역, 영화 정보를 담아 보여줍니다.

디자인은 [`REF.png`](REF.png)의 미니멀·빈티지 편지지 스타일을 참고했습니다.

---

## 기술 스택

- HTML
- CSS
- JavaScript (Vanilla)
- Google Fonts

별도의 빌드 도구, 프레임워크, 백엔드는 사용하지 않습니다.

---

## 주요 기능

### 명언 표시
- `linelist.md`에 정리된 **아카데미 수상 영화 명대사 20선** 사용
- **영어 원문**(메인) + **한국어 번역**(보조) + **영화명 · 연도** 표시
- 페이지 로드 시 무작위 명언 1개 표시

### 네비게이션
- **→ (다음)**: 새로운 무작위 명언 불러오기
- **← (이전)**: 직전에 본 명언 1개로 되돌아가기
- 키보드 `ArrowLeft` / `ArrowRight` 지원

### 테마 전환
- **Light**: 밝은 배경 + 빈티지 노란 카드 (`#f2e6c4`)
- **Dark**: 어두운 배경 + 어두운 편지지 카드
- 🌙 / ☀️ 원형 버튼으로 전환
- 선택한 테마는 `localStorage`에 저장

### 디자인
- REF 이미지 기반 편지지·카드 UI
- 구리색 가로 라인, 그레인 텍스처
- 카드 모서리 `border-radius: 12px`
- 영어 명언: **Pinyon Script** (캘리그래피 필기체)
- 브랜드: **Great Vibes** — 두 라인 사이 우측 정렬
- 본문·메타: **Lora**
- 모바일 우선 반응형 (max-width 480px 카드)

---

## 파일 구조

```
02-groom-project-pocketline/
├── index.html      # 앱 진입점
├── styles.css      # 스타일 및 테마 변수
├── script.js       # 명언 로직, 네비게이션, 테마 전환
├── quotes.js       # 명언 데이터 (linelist.md 기반)
├── linelist.md     # 원본 명언 목록 (Markdown)
├── REF.png         # 디자인 참조 이미지
└── README.md       # 프로젝트 문서
```

### 데이터 구조 (`quotes.js`)

```javascript
{
  english: "Tomorrow is another day.",
  korean: "내일은 내일의 태양이 뜰 거야.",
  movie: "바람과 함께 사라지다",
  movieEn: "Gone with the Wind",
  year: 1939
}
```

---

## 실행 방법

1. 저장소(프로젝트 폴더)를 클론하거나 다운로드합니다.
2. 브라우저에서 `index.html`을 직접 엽니다.

```bash
open index.html
```

로컬 서버 없이도 동작합니다. Google Fonts는 CDN으로 로드되므로 처음 실행 시 인터넷 연결이 필요합니다.

---

## 작업 히스토리

### 1. MVP 구현
- HTML / CSS / JavaScript로 기본 웹앱 구축
- `linelist.md` 20개 명언을 `quotes.js` 배열로 변환
- REF.png 스타일의 편지지 카드 UI 적용
- 무작위 명언 표시 + `One more line` 버튼
- Space / Enter 키보드 단축키

### 2. UI 1차 개선
- 어두운 배경 + 빈티지 노란 카드 색상
- 단일 버튼 → 좌/우 네비게이션 (← / →)
- 영어 대문자 → 원문 대소문자 유지
- 영어 폰트 필기체 적용 (Caveat)
- 브랜드명 크기 축소, 두 구리색 라인 사이 배치

### 3. UI 2차 개선
- Light / Dark 테마 분리 및 토글 버튼 추가
- 카드 모서리 둥글게 (`12px`)
- 영어 필기체를 **Pinyon Script**로 변경 (더 고급스러운 캘리그래피)
- 테마 선택 `localStorage` 저장

### 4. 테마 버튼 개선
- 텍스트 버튼 → 원형 🌙 / ☀️ 버튼
- 브랜드 라인 아래 왼쪽으로 위치 이동

---

## 접근성

- 시맨틱 HTML (`<main>`, `<blockquote>`, `<footer>`, `<nav>`)
- 버튼 `aria-label` 제공
- 키보드 네비게이션 지원

---

## 향후 확장 아이디어 (미구현)

- 명언 즐겨찾기
- SNS 공유
- `linelist.md` 자동 파싱

---

## 라이선스 / 크레딧

- **Developed by Sso**
- 명언 데이터: [`linelist.md`](linelist.md)
