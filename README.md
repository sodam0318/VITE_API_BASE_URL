# EST Unwash

React, TypeScript, Vite로 만든 ESG 기업 정합성 조회 프론트엔드입니다.

## 로컬 실행

Node.js 20.19 이상이 필요합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`의 API 주소를 실제 백엔드 주소로 변경합니다.

```env
VITE_API_BASE_URL=https://api.example.com
```

`VITE_` 환경변수는 브라우저 코드에 포함됩니다. 비밀키나 비밀번호는 넣지 마세요.

## 배포 전 확인

```bash
npm run lint
npm run build
npm run preview
```

빌드 결과는 `dist` 폴더에 생성됩니다.

## Vercel 배포

1. 프로젝트를 GitHub 저장소에 올립니다.
2. Vercel에서 **Add New → Project**를 선택하고 저장소를 연결합니다.
3. Framework Preset은 `Vite`를 선택합니다.
4. 프로젝트의 **Settings → Environment Variables**에 다음 값을 추가합니다.

   - Name: `VITE_API_BASE_URL`
   - Value: 외부에서 접근 가능한 HTTPS 백엔드 주소
   - Environments: Production, Preview, Development

5. Deploy를 실행합니다.

`vercel.json`에 Vite 빌드 설정과 SPA rewrite가 포함되어 있어 `/ranking`이나 `/company/...` 주소를 직접 열거나 새로고침해도 앱으로 연결됩니다.

## 백엔드 확인 사항

- `localhost` 또는 로컬 ngrok 주소 대신 인터넷에서 접근 가능한 HTTPS 주소가 필요합니다.
- 백엔드 CORS 설정에서 Vercel 배포 도메인(예: `https://프로젝트명.vercel.app`)을 허용해야 합니다.
- 환경변수를 바꾼 뒤에는 Vercel에서 재배포해야 새 값이 번들에 반영됩니다.
