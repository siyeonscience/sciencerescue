# 과학 구조대 대원 만들기 (태블릿용)

학생이 태블릿에서 과학 구조대 캐릭터를 꾸며 '출동!'으로 보내는 페이지입니다.
보낸 캐릭터는 Firebase Firestore의 `rescuers`에 저장되고, 2단계 칠판 화면이 이를 읽어 보여 줍니다.

## 보안 구조
- 이 페이지는 `addDoc`(추가)만 씁니다. 읽기 코드가 없고, 칠판 화면의 주소나 코드도 들어 있지 않습니다.
- `firestore.rules`가 서버에서 막아 줍니다. 누구나 정해진 형식의 대원 '추가'만 할 수 있고,
  읽기·수정·삭제는 선생님 계정(TEACHER_UID)만 가능합니다. F12로 코드를 고쳐도 다른 대원 정보를 읽을 수 없습니다.
- `js/firebase-config.js`의 값은 공개되어도 되는 값입니다.

## 1. Firebase 준비 (무료 Spark 요금제)
1. https://console.firebase.google.com 에서 새 프로젝트를 만듭니다. (Google 애널리틱스는 꺼도 됩니다)
2. 빌드 > Firestore Database > 데이터베이스 만들기 > 위치 `asia-northeast3 (서울)` > 프로덕션 모드로 시작.
3. Firestore > 규칙 탭에 `firestore.rules` 내용을 그대로 붙여 넣고 게시합니다.
4. 프로젝트 설정(톱니바퀴) > 내 앱 > 웹 앱(</>) 추가 > 표시되는 `firebaseConfig`의 값을
   `js/firebase-config.js`에 붙여 넣습니다.

## 2. GitHub Pages로 배포
1. GitHub에서 새 저장소를 **Public**으로 만듭니다. (무료 계정은 Public 저장소만 Pages 사용 가능)
2. Add file > Upload files로 이 폴더의 파일을 폴더 구조 그대로 올립니다. (`index.html`, `js/`, `.nojekyll` 등)
3. Settings > Pages > Source: Deploy from a branch > Branch: `main` / `(root)` > Save.
4. 1~2분 뒤 `https://<아이디>.github.io/<저장소이름>/` 으로 접속합니다.

## 3. 행사 당일 (안드로이드 태블릿)
- 크롬에서 주소를 열고 메뉴(⋮) > '홈 화면에 추가' 또는 '앱 설치'를 누르면 '과학 구조대' 아이콘이 생깁니다. 그 아이콘으로 열면 주소창 없이 가로 전체 화면으로 열립니다.
- 설정 > 보안 > **앱 고정(화면 고정)**을 켜면 학생이 다른 앱이나 화면으로 나가지 못합니다.

## 4. 칠판 화면 (`/board/`)
- 주소: `https://<아이디>.github.io/<저장소이름>/board/` (태블릿 페이지에는 이 주소가 없습니다)
- 미리보기: 주소 끝에 `?demo`를 붙이면 Firebase 없이 가짜 대원이 6초마다 나옵니다.
- 처음 한 번 준비
  1. Firebase 콘솔 > Authentication > 시작하기 > 로그인 방법 > **Google** 사용 설정.
  2. Authentication > 설정 > 승인된 도메인 > `<아이디>.github.io` 추가.
  3. 칠판 화면에서 선생님 Google 계정으로 로그인 → 화면에 나오는 UID를 복사.
  4. Firestore 규칙의 `TEACHER_UID`를 그 값으로 바꿔 게시하고 새로고침.
- 화면을 누르거나 마우스를 움직이면 오른쪽 위에 '전체 화면' 버튼이 잠깐 보입니다.
