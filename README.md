# github.io profile

개인 프로필용 정적 사이트입니다.

## 로컬 미리보기

```bash
python3 -m http.server 8000
# 또는
npx serve .
```

브라우저에서 `http://localhost:8000` 열기.

## 배포 (GitHub Pages)

1. GitHub에서 `<username>.github.io` 이름으로 저장소 생성
2. 이 디렉터리를 push
3. Settings → Pages에서 `main` 브랜치 루트 선택
4. `https://<username>.github.io` 접속

## 수정할 곳

- `index.html` — 이름, 소개, 스킬, 프로젝트, 경력 (플레이스홀더 교체)
- `style.css` — 색상/폰트 (`:root` 변수)
- `script.js` — 테마 토글 로직 (수정 거의 불필요)
