# Page Pulse
Simple website audit tool using React, Express, Axios and Cheerio. Measures HTTP status, fetch time, metadata, H1 count, missing alt attributes and approximate word count from server-returned HTML (not rendered JavaScript).

## Local development (Node 22.12+)
Open two terminals in the repository root:

```sh
npm ci --prefix server
npm run dev --prefix server
```

```sh
npm ci --prefix client
npm run dev --prefix client
```

Open the Vite URL printed in the terminal. Vite proxies `/api` to port 5000. Test with https://example.com.

## Tests and build

```sh
npm test --prefix server
npm run build --prefix client
```

## Vercel
Import the repository with Root Directory set to the repository root (not client), Framework Preset Other, Node 22.x. Use the committed vercel.json settings. The API functions and frontend share the same origin; no API URL environment variable is needed. Redeploy and check `/api/health`, then audit example.com. Production deployment has not been verified in this environment.

## Limitations
Public IPv4 HTTP(S) targets only; private addresses, credentials and nonstandard ports are blocked. Redirects are validated, DNS lookup is restricted, responses are capped at 2 MiB and fetches have a time budget. Sites can block automated requests. Add platform rate limiting before high-volume public use. This is not a comprehensive accessibility or security scanner.
