# Chainlink Feed Source

The application retrieves live Chainlink price data primarily from the following WebSocket endpoint:

**URL:** `wss://ws-live-data.polymarket.com`

This endpoint appears to be a public service provided by Polymarket and does not require authentication (no API key needed).

## Usage in Other Applications

Since the endpoint is public and unauthenticated, it can likely be used in other applications to fetch real-time Chainlink prices for supported cryptocurrencies (e.g., BTC, ETH, SOL, etc.) for free.

### Protocol Details

**1. Connection:**
Connect to `wss://ws-live-data.polymarket.com` using a standard WebSocket client.

**2. Subscription:**
Send a JSON message to subscribe to the Chainlink price topic:

```json
{
  "action": "subscribe",
  "subscriptions": [
    {
      "topic": "crypto_prices_chainlink",
      "type": "*",
      "filters": ""
    }
  ]
}
```

**3. Data Format:**
The server sends price updates in the following JSON format:

```json
{
  "connection_id": "...",
  "payload": {
    "full_accuracy_value": "83090944227761210000000",
    "symbol": "btc/usd",
    "timestamp": 1769852476000,
    "value": 83090.94422776121
  },
  "timestamp": 1769852477908,
  "topic": "crypto_prices_chainlink",
  "type": "update"
}
```

- `payload.symbol`: The trading pair (e.g., "btc/usd").
- `payload.value`: The current price.
- `payload.timestamp`: The timestamp of the price update.

## Disclaimer

This endpoint is not officially documented as a public API for general use. Use it responsibly and be aware that it might change or have rate limits not explicitly stated.
