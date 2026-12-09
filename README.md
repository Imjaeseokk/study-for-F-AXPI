# AI Engineering Study Log

정적 HTML/CSS/JS 학습 관리 페이지. 별도 패키지 설치 불필요.

## 실행

이 디렉터리에서 `python -m http.server 8000` 실행 후 http://localhost:8000 접속.
GitHub Pages는 index.html, style.css, app.js, curriculum.js를 배포 루트에 넣고 Pages를 활성화합니다. 홈서버는 동일 파일을 정적 웹 루트에 복사합니다.

## 기록

체크 상태, 학습 기록, 메모, 테마는 localStorage에 저장됩니다. 기기/브라우저/주소 간 자동 동기화는 없습니다. JSON 백업을 주기적으로 내려받고 다른 기기에서 복원하세요. 복원은 기존 기록을 교체합니다. 공개 Pages에는 회사 내부 코드나 기밀 정보를 포함하지 마세요.

## 편집

curriculum.js의 parts / chapters / topics / resources를 수정합니다. 기존 학습 이력을 유지하려면 topic 및 chapter ID를 변경하지 마세요. 리소스의 가격 및 자격증 운영 상태는 제공 기관에서 확인하세요.

디자인은 imjaeseokk.github.io의 문서 중심 레이아웃과 번호형 목록, 테마 전환을 참고한 독립 구현입니다. 원본 CSS를 복제하지 않았습니다. JS 구문 및 데이터 참조 검사 완료. 브라우저 실행 검사는 실행 환경의 접근 제한으로 완료하지 못했습니다.
