# ShadowNote Client

React client for ShadowNote. Mobile-first UI with realtime feed, anonymous posting, and popularity sorting.

**Highlights**
- Realtime updates via WebSocket
- Mobile-first layout and animations
- Anonymous posting flow with validation
- Live online counter and popularity sorting

**Tech Stack**
- React (CRA)
- Tailwind CSS
- WebSocket client

**Requirements**
- Node.js 18+

**Quick Start**
```bash
npm install
cp .env.example .env
npm start
```

**Scripts**
- `npm start` dev server
- `npm run build` production build
- `npm run tailwind` watch Tailwind compile

**Environment**
Create `.env` from `.env.example`.

| Variable | Purpose |
| --- | --- |
| `REACT_APP_API_URL` | Backend API base URL |
| `REACT_APP_WS_URL` | Production WebSocket URL |
| `REACT_APP_DEV_WS_URL` | Dev WebSocket URL |
| `REACT_APP_DEV` | `true` enables dev mode |
| `REACT_APP_INSTAGRAM_URL` | Social link in header |

**App Flow**
1. Connects to WebSocket.
2. Sends `login` with a device fingerprint.
3. Uses `ping` to fetch feed and popularity list.
4. Sends `send`, `like`, and `dislike` events.

**Screens**
- Home feed
- Send post
- Popular list
- Error and mobile orientation handling

**Structure**
- `src/shadow` screens and layouts
- `src/utils` helpers, auth, websocket utils
- `src/config.js` env config

**Customization**
- Update colors and gradients in `src/utils/custom.css` and `src/utils/tailwind.css`.
- Header social link comes from `REACT_APP_INSTAGRAM_URL`.

**License**
MIT
