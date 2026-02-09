module.exports = {
    "api": process.env.REACT_APP_API_URL || "https://example.com",
    "websocket": process.env.REACT_APP_WS_URL || "wss://example.com/websocket",
    "devwebsocket": process.env.REACT_APP_DEV_WS_URL || "wss://example.com/websocket",
    "instagram": process.env.REACT_APP_INSTAGRAM_URL || "https://instagram.com/example",
    "dev": String(process.env.REACT_APP_DEV || "false").toLowerCase() === "true"
}
