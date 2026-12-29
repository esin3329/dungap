# 둔갑

![둔갑](public/cover.jpg)

흰 인형에 주변 색을 칠해 배경 속으로 사라지는 3D 숨바꼭질입니다. 고양이는 자기 눈에 보이는 장면을 실제로 그려 보고, 인형과 배경의 색 차이로 알아챕니다. 거꾸로 숨은 인형을 찾는 단계도 있습니다. 방 4곳, 12단계와 끝없는 모드가 있습니다.

## 실행

Node.js 24 기준입니다. 빌드 과정은 없습니다.

```sh
npm install
npm run dev      # http://localhost:8787
npm test
npm run deploy   # Cloudflare 로그인 필요, https://dungap.qlqlf2226.workers.dev/
```

그림과 소리는 코드로 만들고, 진행 상황은 브라우저의 `localStorage`에 저장합니다. 글꼴은 Google Fonts의 OFL 글꼴에서 쓰는 글자만 추려 `public/shared/fonts/`에 둡니다. 화면 문구를 바꾸면 `npm run fonts`로 다시 추립니다. 주소 끝에 `?debug`를 붙이면 콘솔에서 `window.__game`으로 상태를 볼 수 있습니다.

## 구조

- `public/world.js`: 방과 가구, 무늬
- `public/actors.js`: 인형, 고양이, 색 차이로 판정하는 시야
- `public/main.js`: 진행, 칠하기, 조작
- `public/shared/three.min.js`: three.js 0.188 번들 (MIT, `three.LICENSE.txt`)
