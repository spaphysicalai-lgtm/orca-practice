# Orca 실습 프로젝트

Orca ADE에서 에이전트에게 작업을 시켜보기 위한 간단한 할 일 목록 웹앱입니다.

## 실행
```powershell
python -m http.server 8000
```
브라우저에서 http://localhost:8000 을 엽니다. (`index.html`을 더블클릭해도 됩니다.)

## 실습 아이디어
- 에이전트 A: 할 일을 localStorage에 저장하기
- 에이전트 B: 다크 모드 추가하기
- 각 worktree의 diff를 비교해 보기
