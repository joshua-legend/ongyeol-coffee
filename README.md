# React 프로젝트 안내서

이 프로젝트는 **React**로 화면을 만들고 **Vite**로 개발 서버 실행과 빌드를 처리합니다. React를 처음 시작할 때 참고할 수 있도록 폴더와 파일의 역할을 정리했습니다.

현재 화면은 가상의 카페 브랜드 **온결커피**를 위한 시안입니다. 가맹 문의 이메일과 브랜드 정보는 실제 운영 정보가 아니므로, 실제 사이트에 사용할 때 교체하세요.

## 시작하기

프로젝트 폴더에서 터미널을 열고 아래 명령어를 실행하세요.

```bash
npm install
npm run dev
```

`npm run dev`를 실행하면 터미널에 로컬 주소가 표시됩니다. 주소를 브라우저에서 열면 현재 앱을 볼 수 있습니다. 개발 서버를 종료하려면 터미널에서 `Ctrl+C`를 누르세요.

## 배포

`main` 브랜치에 변경 사항을 푸시하면 GitHub Actions가 빌드하고 GitHub Pages에 배포합니다. Vite의 배포 경로는 `vite.config.js`에 설정되어 있습니다.

## 프로젝트 구조

```text
react/
├─ .github/
│  └─ workflows/
│     └─ deploy.yml
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
├─ src/
│  ├─ animations/
│  │  └─ variants.js
│  ├─ components/
│  │  ├─ common/
│  │  │  ├─ ArrowLink.jsx
│  │  │  ├─ Brand.jsx
│  │  │  └─ Eyebrow.jsx
│  │  ├─ layout/
│  │  │  ├─ SiteFooter.jsx
│  │  │  └─ SiteHeader.jsx
│  │  └─ sections/
│  │     ├─ BenefitItem.jsx
│  │     ├─ FranchiseSection.jsx
│  │     ├─ HeroSection.jsx
│  │     ├─ MenuCard.jsx
│  │     ├─ MenuSection.jsx
│  │     └─ StorySection.jsx
│  ├─ data/
│  │  ├─ franchiseBenefits.js
│  │  ├─ heroSlides.js
│  │  └─ menuItems.js
│  ├─ assets/
│  │  ├─ hero.png
│  │  ├─ react.svg
│  │  └─ vite.svg
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ .gitignore
├─ .oxlintrc.json
├─ index.html
├─ package.json
├─ package-lock.json
├─ vite.config.js
└─ README.md
```

### 최상단 파일과 폴더

- **`index.html`**: 브라우저가 처음 여는 HTML 파일입니다. `src/main.jsx`가 React 화면을 넣을 `root` 요소가 들어 있습니다.
- **`package.json`**: 프로젝트 정보, 설치할 라이브러리, 실행 명령어가 적혀 있습니다. `npm run dev`는 개발 서버, `npm run build`는 배포용 파일 생성, `npm run preview`는 빌드 결과 미리보기, `npm run lint`는 코드 검사를 실행합니다.
- **`package-lock.json`**: 설치된 라이브러리의 정확한 버전을 기록합니다. 직접 수정하기보다 `npm install`이 관리하게 두세요.
- **`.github/workflows/deploy.yml`**: `main` 브랜치에 푸시될 때 앱을 빌드하고 GitHub Pages에 배포합니다.
- **`vite.config.js`**: Vite 설정 파일입니다. 현재는 React 플러그인을 연결합니다.
- **`.gitignore`**: Git이 기록하지 않을 파일과 폴더 목록입니다. `node_modules`와 `dist`처럼 다시 만들 수 있는 결과물을 제외합니다.
- **`.oxlintrc.json`**: Oxlint 코드 검사 도구의 설정 파일입니다.
- **`README.md`**: 지금 읽고 있는 프로젝트 설명서입니다.
- **`public/`**: 빌드 과정에서 파일 내용을 변환하지 않고 그대로 제공할 정적 파일을 둡니다. 예를 들어 `public/favicon.svg`는 사이트 아이콘이고, `public/icons.svg`는 화면에서 사용하는 아이콘 모음입니다.
- **`src/`**: 직접 작성하는 React 코드와 스타일의 중심 폴더입니다.
- **`src/App.jsx`**: 페이지의 큰 구조를 조합합니다. 헤더, 각 섹션, 푸터 컴포넌트를 이 파일에서 배치합니다.
- **`src/components/common/`**: 여러 화면에서 재사용하는 작은 UI 컴포넌트를 둡니다. `Brand`, `ArrowLink`, `Eyebrow`가 여기에 있습니다.
- **`src/components/layout/`**: 사이트 전체 레이아웃에 공통인 헤더와 푸터를 둡니다.
- **`src/components/sections/`**: 브랜드 소개, 메뉴, 가맹 안내처럼 페이지의 주요 영역과 그 안에서 쓰는 컴포넌트를 둡니다.
- **`src/animations/variants.js`**: Framer Motion에서 공통으로 사용하는 페이드업·순차 애니메이션 설정을 관리합니다. 기기에서 동작 줄이기를 설정한 경우에는 불필요한 이동 애니메이션과 슬라이더 자동 재생을 줄입니다.
- **`src/data/`**: 메뉴, 가맹 혜택, 메인 슬라이드처럼 화면에서 보여줄 정적 데이터를 컴포넌트와 분리해 관리합니다.
- **`node_modules/`**: 설치된 라이브러리가 저장되는 폴더입니다. 직접 수정하지 말고 Git에도 올리지 않습니다.
- **`dist/`**: `npm run build`가 생성하는 배포용 결과 폴더입니다. 소스 코드를 수정하는 곳이 아닙니다.

### `src/` 안의 파일

- **`main.jsx`**: React 앱의 시작점입니다. `App` 컴포넌트를 HTML의 `root` 요소에 연결하고 공통 스타일인 `index.css`를 불러옵니다.
- **`App.jsx`**: 여러 화면 컴포넌트를 조합하는 진입 화면입니다. 개별 섹션을 수정할 때는 `components/sections/`의 해당 파일을 수정하세요.
- **`App.css`**: 카페 랜딩 페이지의 섹션과 컴포넌트 스타일입니다.
- **`index.css`**: 앱 전체에 공통으로 적용되는 기본 글꼴, 색상, 페이지 레이아웃 등의 스타일입니다.
- **`assets/`**: 코드에서 가져와 사용하는 로컬 이미지와 아이콘을 둡니다. 현재 카페 사진과 글꼴은 외부 이미지·글꼴 주소에서 불러오므로 인터넷 연결이 필요합니다.
- **`HeroSection.jsx`**: Swiper로 첫 화면 전체를 채우는 4장의 커피 이미지 슬라이드를 표시합니다. 자동 재생·반복과 Framer Motion 텍스트/이미지 전환을 적용했습니다. 스크롤 진입, 메뉴 카드 호버, 링크 반응에도 애니메이션을 사용합니다.

## 화면이 만들어지는 순서

1. 브라우저가 `index.html`을 엽니다.
2. `index.html`이 `src/main.jsx`를 실행합니다.
3. `main.jsx`가 `App.jsx`의 `App` 컴포넌트를 화면에 표시합니다.
4. `App.jsx`와 `main.jsx`가 불러온 CSS 파일이 화면 모양을 지정합니다.

메뉴와 가맹 혜택 문구는 `src/data/`에서 수정하고, 화면 구성은 `src/components/sections/`에서, 공통 애니메이션 설정은 `src/animations/variants.js`에서, 색상과 모양은 CSS 파일에서 수정하세요. 파일을 저장하면 Vite가 변경 사항을 브라우저에 빠르게 반영합니다.
