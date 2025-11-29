# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Backend Integration

This admin portal ships with a small API client and service layer to make backend integration straightforward.

- Set the API base URL with the Vite environment variable `VITE_API_BASE_URL` (for example in a `.env` file):

```powershell
# .env
VITE_API_BASE_URL=https://api.example.com
```

- The client exposes `src/services/apiClient.js` and high-level service helpers in `src/services/*` (e.g. `adminDoctorService`, `adminPatientService`, `statsService`).
- Services fallback to local mock data (`src/utils/adminMockData.js`) when the backend is unreachable — this keeps the UI functional during integration.

If you want me to wire the service endpoints to your real API, provide the endpoint paths or a brief API spec and I will update `statsService.js` and other services accordingly.
