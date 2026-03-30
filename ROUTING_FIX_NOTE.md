Routing fix applied:

- Switched frontend router from BrowserRouter to HashRouter for reliable navigation in local and deployed static hosting environments.
- This avoids route 404 / blank page issues when opening or refreshing nested paths like /hotels or /admin/dashboard without server-side SPA fallback configuration.
- Pinned frontend to stable CRA-compatible versions: React 18.2.0 and react-router-dom 6.28.0.

After extracting:
1. cd frontend
2. npm install
3. npm start

URLs will now use hash-based routing, for example: http://localhost:3000/#/hotels
