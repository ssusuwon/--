# 메인 페이지 & 공통 레이아웃 올리기 가이드 (팀장용)

## 0. 파일 구성

```
index.html          ← 메인 페이지
css/main.css        ← 메인 페이지 전용 디자인
common/config.js    ← ★ 팀원 페이지 링크 설정 (여기만 고치면 됨)
common/layout.js    ← 공통 헤더 + 왼쪽 사이드바(검색·로그인·회원가입·고객문의) + 푸터
common/layout.css   ← 공통 레이아웃 디자인
_template/index.html← 팀원용 예시 페이지 틀
```

- 로그인/회원가입/고객문의는 서버가 없는 정적 사이트라 **데모 기능**입니다(브라우저에만 저장, 접수 메시지만 표시).
- 검색창에 "슬픔", "공포", "액션" 같은 단어를 넣으면 맞는 기분 카테고리를 찾아줍니다.
- 팀원 링크가 아직 비어 있으면 카드를 눌렀을 때 "준비 중" 안내가 뜹니다.

## 1. 처음 한 번만: 깃 설치 확인 & 사용자 등록

```bash
git --version                                  # 깃 설치 확인 (버전이 나오면 OK)
git config --global user.name "내 깃허브 아이디"
git config --global user.email "깃허브에 등록한 이메일"
```

## 2. 팀 저장소를 내 컴퓨터로 가져오기 (clone)

```bash
cd Desktop                                     # 작업할 위치로 이동
git clone https://github.com/<아이디>/<저장소이름>.git
cd <저장소이름>                                 # 저장소 폴더 안으로 들어가기
```

## 3. 내 작업용 브랜치 만들기 (branch)

```bash
git checkout -b feature/main-layout            # 새 브랜치를 만들고 그 브랜치로 이동
git branch                                     # 지금 어떤 브랜치인지 확인 (* 표시)
```

## 4. 파일 넣기

이 폴더의 파일들(`index.html`, `css/`, `common/`, `_template/`)을 저장소 폴더 안에 복사합니다.
`index.html`을 더블클릭해서 브라우저로 열어 잘 보이는지 확인하세요.

## 5. 변경사항 저장하기 (add → commit)

```bash
git status                                     # 바뀐 파일 목록 확인 (빨간색 = 아직 안 담음)
git add .                                      # 바뀐 파일 전부 담기
git status                                     # 초록색으로 바뀌었는지 확인
git commit -m "메인 페이지 및 공통 레이아웃 추가"   # 설명과 함께 저장
git log --oneline                              # 저장 기록 확인
```

## 6. 깃허브에 올리기 (push)

```bash
git push origin feature/main-layout            # 내 브랜치를 깃허브로 올리기
```

처음 push 때 로그인 창이 뜨면 깃허브 계정으로 로그인합니다.
(비밀번호 대신 **Personal Access Token**을 요구하면: 깃허브 → Settings → Developer settings → Personal access tokens에서 발급)

## 7. Pull Request(PR) 만들고 합치기 (merge)

1. 깃허브 저장소 페이지에 들어가면 **"Compare & pull request"** 노란 버튼이 뜹니다 → 클릭
2. base: `main` ← compare: `feature/main-layout` 확인
3. 제목/설명 작성 후 **Create pull request**
4. 팀장이므로 내용 확인 후 **Merge pull request → Confirm merge**

## 8. 합친 뒤 내 컴퓨터도 최신으로 맞추기 (pull)

```bash
git checkout main                              # main 브랜치로 이동
git pull origin main                           # 깃허브의 최신 내용 받아오기
```

## 9. 팀원 페이지 연결하기

팀원이 자기 페이지를 올리면 `common/config.js`의 `url`만 채우고 5~7번을 반복합니다.

```js
url: "sad/index.html"                          // 같은 저장소 안 폴더일 때
url: "https://아이디.github.io/저장소/"          // 다른 사이트일 때
```

팀원에게는 `_template/index.html`을 복사해서 `sad`, `thrill`, `happy`, `angry` 폴더로 쓰라고 하면 헤더·사이드바가 똑같이 붙습니다.

## 10. (선택) 사이트를 인터넷에 공개하기: GitHub Pages

저장소 → **Settings → Pages** → Branch를 `main` / `(root)`로 선택 → Save
몇 분 뒤 `https://<아이디>.github.io/<저장소이름>/` 주소로 접속됩니다.

## 자주 나오는 문제

| 증상 | 해결 |
|---|---|
| `rejected ... fetch first` | `git pull origin main` 먼저 한 뒤 다시 push |
| `CONFLICT` (충돌) | 파일에서 `<<<<<<<`, `>>>>>>>` 부분을 정리 → `git add .` → `git commit` |
| 브랜치를 잘못 만들었을 때 | `git checkout main` 후 다시 `git checkout -b 새이름` |
