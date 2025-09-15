# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:


## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Development (backend API)

If you run the backend locally, set the API URL using Vite env var `VITE_API_URL`.

- Create a `.env` file in the `client` folder (you can copy `.env.example`).
- Example: `VITE_API_URL=http://localhost:8000`

Start the server and client in separate terminals:

```bash
# Start backend (from project root or server folder)
cd server
npm run dev

# Start frontend
cd client
npm run dev
```

The client will use `import.meta.env.VITE_API_URL` as the base URL. By default it falls back to `http://localhost:8000`.
