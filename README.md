# Page Pulse

Page Pulse is a web application that analyzes a webpage and provides basic SEO and page health metrics.

## Features

- HTTP Status Code
- Response Time
- Page Title
- Meta Description
- H1 Count
- Images Missing Alt Text
- Approximate Word Count
- Error handling for:
  - Invalid URLs
  - Request timeouts
  - Non-HTML pages

## Tech Stack

### Frontend
- React
- Vite

### Backend
- Node.js
- Express
- Axios
- Cheerio

## Project Structure

```
page-pulse/
├── client/
├── server/
│   ├── routes/
│   ├── utils/
│   ├── tests/
│   └── index.js
└── README.md
```

## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## API

### POST /api/audit

Request

```json
{
  "url": "https://example.com"
}
```

Response

```json
{
  "status": 200,
  "responseTime": 312,
  "title": "Example Domain",
  "metaDescription": "...",
  "h1Count": 1,
  "missingAltImages": 2,
  "wordCount": 215
}
```

## Testing

Run:

```bash
cd server
npm test
```

## Design Decisions

### 1. Separate Frontend and Backend

React handles the user interface while Express handles webpage analysis. This keeps responsibilities separated and makes the application easier to maintain.

### 2. Cheerio for HTML Parsing

Cheerio provides fast server-side HTML parsing using a jQuery-like API, making it simple to extract SEO-related information.

### 3. Modular Parser

The HTML parsing logic is isolated in `parser.js`, making it reusable and easy to test independently.

## Future Improvements

- Lighthouse integration
- SEO scoring
- PDF report export
- Historical audit tracking
- Accessibility checks