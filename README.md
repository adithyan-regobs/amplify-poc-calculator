# calculator-app

Vite + React calculator deployed via AWS Amplify.

## Local dev
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Deployment
This repo is connected to AWS Amplify via Terraform in `../infra/`. Pushing to `main` triggers an auto-build using `amplify.yml`.

