# Engineering Study Log

개인 기술 학습 커리큘럼과 학습 이력을 관리하는 정적 웹 앱입니다. 별도 패키지 설치는 필요하지 않습니다.

## 실행과 배포

이 디렉터리에서 `python -m http.server 8000` 실행 후 `http://localhost:8000`에 접속합니다. GitHub Pages는 Repository 루트에서 배포하면 됩니다. 모든 앱 자산은 상대 경로를 사용합니다.

## 학습 기록

Topic 완료, L0–L4 현재 수준, Topic 또는 Chapter 학습 세션, Chapter 임시 메모, 테마를 브라우저 LocalStorage에 저장합니다. 기기나 브라우저 간 자동 동기화는 없습니다. JSON 백업을 정기적으로 내려받으세요. 복원은 현재 기록을 교체합니다.

기존 V1 기록을 처음 읽거나 V1 JSON 백업을 복원하면 **기존 완료 Topic은 미완료로 초기화**됩니다. 과거 학습 이력과 Chapter 메모는 유지됩니다. 기존 `ai-engineering-study-v1` LocalStorage 값은 삭제하지 않습니다. 새 V2 백업은 완료 상태도 보존합니다.

## 콘텐츠 수정과 검증

`curriculum.js`의 Part, Chapter, Topic, Resource ID와 기존 내용을 함부로 변경하지 마세요. `node --test`와 `node --check app.js`로 저장 Migration 및 콘텐츠 참조를 점검할 수 있습니다. 개인 메모와 백업 파일, 회사 내부 정보는 공개 저장소에 Commit하지 마세요.

설계와 다음 작업은 `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`를 참고하세요.
