import { useState } from 'react';
import { auditWebsite } from './api';
import './App.css';

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult(null);
    let target = url.trim();
    if (!/^[a-z][a-z\d+.-]*:/i.test(target)) target = 'https://' + target;
    try {
      const parsed = new URL(target);
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error();
    } catch {
      setError('Please enter a valid website URL.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await auditWebsite(target);
      setResult({ ...data, url: target });
    } catch (err) {
      const error = err.response?.data?.error;

setError(
  typeof error === 'string'
    ? error
    : error?.message || 'Unable to audit the website. Please try again.'
);
    } finally {
      setLoading(false);
    }
  }

  const rows = result ? [
    ['HTTP status', result.status],
    ['Response time', `${result.responseTime} ms`],
    ['Page title', result.title || 'Not found'],
    ['Meta description', result.metaDescription || 'Not found'],
    ['H1 headings', result.h1Count],
    ['Images without alt attributes', result.missingAltImages],
    ['Word count', result.wordCount],
  ] : [];

  return (
    <main>
      <h1>Page Pulse</h1>
      <p className="description">Check a website's response time, metadata and basic accessibility.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="url">Website URL</label>
        <div className="form-row">
          <input id="url" value={url} onChange={event => setUrl(event.target.value)} placeholder="https://example.com" required disabled={loading} />
          <button disabled={loading}>{loading ? 'Checking...' : 'Audit Website'}</button>
        </div>
      </form>
      {loading && <p role="status">Fetching website...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {result && (
        <section aria-live="polite">
          <h2>Audit results</h2>
          <p className="description">{result.url}</p>
          <table>
            <thead><tr><th scope="col">Metric</th><th scope="col">Result</th></tr></thead>
            <tbody>{rows.map(([label, value]) => (
              <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
            ))}</tbody>
          </table>
          <p className="note">Results are based on the HTML returned by the website.</p>
        </section>
      )}
      <footer>Built for Digital Heroes Training Task</footer>
    </main>
  );
}
