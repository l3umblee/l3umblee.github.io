# 개인 연구자 홈페이지

빌드 도구 없이 바로 GitHub Pages에 올릴 수 있는 정적 사이트입니다.

## 폴더 구조

```
homepage/
├── index.html          # 페이지 뼈대 (거의 수정할 일 없음)
├── css/style.css       # 디자인 / 색상 (맨 위 :root 에서 색 변경)
├── js/main.js          # 화면 그리는 코드
├── data/content.js     # ★ 모든 내용은 여기서 수정 ★
└── assets/
    ├── img/profile.jpg # 프로필 사진
    ├── cv/CV.pdf       # CV 파일
    └── papers/         # 논문 대표 그림 (썸네일)
```

## 자료 넣는 곳

| 자료 | 넣을 곳 |
|---|---|
| 프로필 사진 | `assets/img/profile.jpg` (정사각형 권장) |
| CV (PDF) | `assets/cv/CV.pdf` |
| 논문 대표 그림 | `assets/papers/파일명.png` → `content.js`의 해당 논문 `thumb`에 경로 입력 |
| 이름·소개·논문·학력 등 텍스트 | `data/content.js` |

## 미리보기

`index.html`을 더블클릭해도 열립니다. 또는 이 폴더에서:

```powershell
python -m http.server 8000
```

## GitHub Pages 배포

1. GitHub에 `아이디.github.io` 이름으로 새 저장소 생성
2. 이 폴더 안의 파일 전부를 저장소 최상단에 업로드
3. Settings → Pages → Branch: `main` / `(root)` 선택
4. 몇 분 뒤 `https://아이디.github.io` 에서 확인
