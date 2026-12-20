# Wild Bird — Figma 웹 프로토타입 v13

## 동화책 9장

기본 화면은 수채화 버전입니다. 서버가 연 주소 뒤에 `?style=original`을 붙이면 원본으로 재생됩니다. `compare.html`에서 장별로 두 버전을 전환할 수 있습니다.

## 실행

1. ZIP을 풀고 `wild-bird-full` 폴더 전체를 보관합니다.
2. Mac에서 `시작.command`를 더블클릭합니다.
3. 브라우저가 열리면 사진 칸을 눌러 갤러리(`assets/gallery`)에서 어린 시절 사진을 고르고 꿈을 입력합니다. 입력란 밖의 종이 또는 `I want to be a ...`를 누르면 펼쳐집니다. Enter로도 진행할 수 있습니다.
4. 실행 중에는 터미널 창을 열어 두세요. 종료는 Control+C입니다.

Python 3이 필요하며 이 컴퓨터에는 설치되어 있습니다. 다른 환경에서는 이 폴더에서 `python3 server.py`를 실행하세요. `index.html`을 직접 열면 번역과 얼굴 탐지가 정상 작동하지 않으므로 실행 파일을 사용해 주세요.

## 반영된 기능

- 최신 Figma의 데스크톱·모바일 시작 화면과 우주비행사 / 박사 / 가수 완성 예시
- 원본의 검은 테두리를 포함한 하늘 배경이 전체 화면을 채움. 바인더와 사진은 비율 유지
- 입력한 첫 페이지가 함께 넘어가는 약 3초의 연속 넘김, 종이 곡률·그림자·링 앞뒤 가림
- 사진은 잘라내거나 늘리지 않고 전체가 들어가도록 배치
- 한국어 단어·문구를 영어로 번역. 직업 사전의 항목으로 제한하지 않음
- `I want to be a ...` 유지, `Wild {번역}.`와 한국어 문구 변경
- 마지막 한글 음절의 받침에 따라 ‘이/가’ 선택
- 완성 화면의 모든 그림 스티커(건물 포함)를 클릭하여 이동·크기·회전 조절
- 이미지 저장: 현재 화면 전체를 PNG로 다운로드. 하단 세 버튼, 선택 테두리, 안내문 제외
- 공유하기: 호버·눌림 효과만 적용
- 처음으로 돌아가기: 사진·입력·조정을 비우고 시작 화면으로 돌아감

영문이나 숫자로 끝나는 입력의 한국어 조사는 기본 ‘가’를 사용합니다. 일반적인 한글 입력은 자동 판별됩니다.

## 스티커 조작

스티커를 누르면 파란 바운딩 박스가 나타납니다.

- 내부 드래그: 이동
- 모서리·변 손잡이 드래그: 원래 비율을 유지하며 크기 조절
- 바깥 원형 손잡이 드래그: 회전 (Shift를 누르면 15도 단위)
- 방향키: 미세 이동, Shift+방향키: 크게 이동
- 빈 공간 클릭 또는 Escape: 선택 해제

얼굴은 기기 안에서 탐지합니다. 여러 얼굴이면 가장 큰 얼굴을 기준으로 헬멧·학사모·넥타이·마이크 등 해당 테마의 스티커를 맞춥니다. 나머지 장식은 Figma 배치를 따릅니다. 탐지가 어려운 사진은 기본 위치에서 직접 조정할 수 있습니다.

음악·가수 관련 입력은 가수, 의사·박사 관련 입력은 박사 예시를 사용하고, 그 외 입력은 우주 테마를 사용합니다. 이는 장식 선택 기준일 뿐 번역할 수 있는 단어를 제한하지 않습니다. 실제 AI 이미지 생성은 사용하지 않습니다.

## 번역과 사진 처리

번역에는 인터넷 연결이 필요합니다. 입력한 꿈 텍스트만 [MyMemory 번역 API](https://mymemory.translated.net/doc/spec.php)로 전송됩니다. 무료 서비스의 사용량 제한이나 연결 오류가 있으면 재시도 안내를 표시합니다. 자동 번역 특성상 문맥에 따른 결과 차이는 있을 수 있습니다.

사진과 얼굴 좌표는 외부로 보내지 않습니다. 동봉된 MediaPipe 모델이 브라우저 안에서 처리합니다. 결과는 새로고침 또는 처음으로 돌아가기를 누르면 초기화됩니다. 데스크톱·모바일 배치를 오갈 때 각 배치의 스티커 조정은 따로 유지됩니다.

## 디자인과 파일

원본 Figma 페이지 `263:498`의 최신 프레임을 기준으로 레이어를 분리했습니다. `layouts.js`는 각 요소의 위치·크기·회전·크롭 정보를 보관합니다. `app.js`는 화면 합성, 넘김, 얼굴 탐지, 스티커 편집과 저장을 담당하고, `server.py`는 로컬 실행과 번역 연결을 담당합니다.

폰트는 컴퓨터에 설치된 Aquiline DEMO와 Pretendard Regular/Medium/SemiBold를 사용했습니다. 추가 폰트 파일은 필요하지 않습니다. 정식 Aquiline 웹폰트를 준비하면 `assets/fonts/Aquiline.otf`를 교체할 수 있습니다.

종이와 링은 원본 이미지 기반 깊이 합성으로 연출합니다. 정밀한 금속·종이 물리 시뮬레이션은 아니며, 종이 폭과 구멍은 애니메이션에 맞춰 통일했습니다. 운영체제에서 ‘동작 줄이기’를 켜면 넘김을 생략합니다.

## 확인한 항목

- 1440×810 데스크톱, 390×762 모바일 시작·완성 배치
- 세 가지 Figma 예시, 첫 페이지와 중간 넘김 장면
- “행복한 사람” → “Happy people” 자유 문구 번역
- 정해진 사진 갤러리(assets/gallery, 10장)에서 선택 및 로컬 얼굴 탐지
- 스티커 선택, 비율 유지 크기 조절, 회전
- PNG 다운로드 및 버튼·선택 테두리 제외
- 공유 버튼의 눌림 효과, 처음으로 돌아가기
- 한글 받침과 세로·정사각형·가로·파노라마 비율 계산

검토용 주소: 실행된 주소 뒤에 `?example=astronaut`, `?example=doctor`, `?example=singer`를 붙이면 예시를 바로 볼 수 있습니다. `?frame=1500`은 모션 1.5초 지점입니다.

## About Project

프로젝트 장표는 다이어리 인터랙션 웹과 분리된 별도 페이지(`about.html`)입니다. 두 페이지 사이에는 이동 버튼이 없고, 주소 뒤에 `/about.html`(GitHub Pages에서는 `/about`도 가능)을 입력해야 들어갈 수 있습니다. 장표는 Figma `정아린 - Space` 파일의 Frame 339를 섹션별로 내보낸 이미지(`assets/about/`)입니다.

자동 재생 장표는 `/about-auto.html`(GitHub Pages에서는 `/about-auto`)입니다. 장표 페이지를 `about.html?auto`로 그대로 띄워 일정한 속도로 스크롤하고, 끝에서 3초 머문 뒤 서서히 사라졌다가 처음부터 다시 시작합니다. 같은 페이지를 쓰므로 장표를 고치면 자동 재생에도 그대로 반영됩니다. 휠·터치·키를 쓰면 멈췄다가 8초 뒤 그 자리에서 이어집니다. 속도는 `about.js`의 `SPEED`입니다.

- 섹션은 스크롤에 맞춰 떠오르고, 챕터 제목은 왼쪽에서 오른쪽으로 써지듯 나타납니다. 상단 바에서 챕터로 이동할 수 있습니다.
- 88 → 89장: 왼쪽 카드가 가운데로 옮겨진 뒤 뒤집히며 Looks Can Kill 이미지로 바뀌고, 핑크 스티커가 붙습니다.
- 96 → 104장: 동화책 9펼침면이 스크롤에 따라 한 장씩 넘어갑니다. 페이지 좌우를 누르거나 방향키로도 넘길 수 있습니다.
- 장표 양옆은 Figma에서 디자인한 배경(1597:1056)을 프레임별로 잘라 이어 붙입니다(`assets/about/bg/`).
- Figma 장표의 영상 레이어는 캡처 대신 실제 영상(`assets/about/video/`)으로, 화면에 보일 때만 반복 재생됩니다. 원본 파일이 있는 영상(Coming Soon, PC·모바일 웹 목업)은 Figma 영상 해시(SHA-1)로 찾아 `.work/build_videos.py`에서 보이는 부분만 잘라 인코딩합니다. 원본이 없는 영상(인스타그램, 스케줄러, Concept Trailer, #WildChallenge)은 Figma `export_video`로 2배 렌더한 뒤 한 번의 반복 길이만큼 잘라 씁니다(`.work/build_figma_videos.py`).
- Figma 장표 댓글로 지정한 12개 장표(디스코그라피, 메시지 흐름, 평판과 이미지, 댓글→Insight, 곡 정보, 가사 구조, 대중 반응, 시각화 방향, 팀 역할 등)는 스크롤하면 화면에 고정된 채 요소가 순서대로 나타난 뒤 다음으로 넘어갑니다. 요소별 레이어는 Figma에서 흰 배경·검은 배경으로 한 번씩 내보내 투명도를 복원하고 `.work/build_fx.py`로 `assets/about/fx/`와 `assets/about/fx.js`를 만듭니다. 타이밍은 `about.js`의 `HOLD`에 있습니다.
- 그 밖의 장표 중 요소를 나눌 수 있는 14장(2·6·7·13·16·19·22·35·37·39·53·58·60·63)은 고정 없이, 프레임이 올라온 뒤 요소가 읽는 순서대로 살짝 떠오르며 나타납니다(`window.ABOUT_BUILD`, `about.js`의 `drawBuild`). 나머지 장표는 기존처럼 프레임 전체가 부드럽게 올라옵니다.
- 3번(빈 화면에 카드 → 사진이 깔리고 → IVE 글자), 15번(미니 타이틀만 있는 빈 화면 → 왼쪽 카드 → 화살표 → 오른쪽 카드), 62번(줄기가 위에서 뻗어 내려온 뒤 여덟 칸이 차례로 등장, 이름표는 회색에서 색이 들어옴)은 고정 장면입니다. 레이어는 `.work/fx_raw/lay4.json`.
- 10번은 고정하지 않고 스크롤하는 동안 문장 카드와 화살표가 순서대로 나타납니다(`about.js`의 `STEP`).
- 22~24번 배경은 검정 → 파랑 → 25번의 밝은 회색까지 한 줄의 CSS 그라데이션으로 이어집니다(`window.ABOUT_GRAD`, `.work/build_edges.py`).
- 요소 분리(`ABOUT_BUILD`)는 그림자를 뺀 실제 박스 기준으로 4px 안에 붙은 것만 묶고, 칩·라벨 같은 작은 조각은 겹친 요소에 함께 붙입니다.
- 장표를 다시 내보낼 때는 모든 프레임을 흰 배경·검은 배경 시트로 한 번씩 내보내 투명도를 복원한 뒤(`.work/raw4`) `.work/build_about.py`, 배경은 클립을 끈 1597:1056 복제본으로 `.work/build_edges.py`, 레이어는 `.work/build_fx.py`, 영상은 `.work/build_figma_videos.py`·`.work/build_videos.py` 순서로 만듭니다. 폭이 1942가 아닌 프레임(1920·1965)은 높이는 그대로 두고 가로만 칼럼 폭에 맞춥니다.
- 운영체제의 ‘동작 줄이기’가 켜져 있으면 모든 장표를 정지 이미지로 보여 줍니다.

## Diary: public vs exhibition
- `index.html` (public): visitors upload their own photo; faces/bodies are detected live (MediaPipe, on-device). Save + share buttons.
- `display.html` (exhibition, `/display`): `window.EXHIBIT=true` → preset gallery (`assets/gallery/`, precomputed `portraits.js`, per-photo stickers `stickers.js`), no save/share, centred "처음으로 돌아가기", and a "책 덮기" button (where SKIP was) that reloads to the cover. Has the home-screen manifest (`manifest.webmanifest`, start_url `./display`).
- The two HTML files are otherwise the same — keep script/style version bumps in sync.
