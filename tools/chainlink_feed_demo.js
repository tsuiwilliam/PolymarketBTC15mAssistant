import WebSocket from "ws";

const WS_URL = "wss://ws-live-data.polymarket.com";

console.log(`Connecting to ${WS_URL}...`);

const ws = new WebSocket(WS_URL);

ws.on("open", () => {
  console.log("Connected!");
  const subscription = {
    action: "subscribe",
    subscriptions: [
      {
        topic: "crypto_prices_chainlink",
        type: "*",
        filters: ""
      }
    ]
  };
  ws.send(JSON.stringify(subscription));
  console.log("Subscribed to Chainlink prices.");
});

ws.on("message", (data) => {
  const msg = data.toString();
  try {
    const parsed = JSON.parse(msg);
    if (parsed.type === "update" && parsed.topic === "crypto_prices_chainlink") {
      const { symbol, value, timestamp } = parsed.payload;
      const date = new Date(timestamp);
      console.log(`[${date.toISOString()}] ${symbol}: $${value}`);
    }
  } catch (err) {
    // Ignore non-JSON or malformed messages
  }
});

ws.on("error", (err) => {
  console.error("WebSocket error:", err);
});

ws.on("close", () => {
  console.log("Connection closed.");
});

// Keep the script running for a bit to show updates, then exit
setTimeout(() => {
  console.log("Demo finished. Closing connection.");
  ws.close();
}, 15000);
