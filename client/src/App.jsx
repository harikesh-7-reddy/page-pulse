import { useState } from "react";
import { auditWebsite } from "./api";

function App() {

    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const handleAudit = async () => {

        setLoading(true);
        setError("");
        setResult(null);

        try {

            const res = await auditWebsite(url);

            setResult(res.data);

        } catch (err) {

            setError(
                err.response?.data?.error || "Something went wrong."
            );

        }

        setLoading(false);

    };

    return (

        <div className="container">

            <h1>Page Pulse</h1>

            <input
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />

            <button onClick={handleAudit}>
                Audit Website
            </button>

            {loading && <p>Loading...</p>}

            {error && <p>{error}</p>}

            {result && (

                <div>

                    <p>Status: {result.status}</p>

                    <p>Response Time: {result.responseTime} ms</p>

                    <p>Title: {result.title}</p>

                    <p>Description: {result.metaDescription}</p>

                    <p>H1 Count: {result.h1Count}</p>

                    <p>Missing Alt Images: {result.missingAltImages}</p>

                    <p>Word Count: {result.wordCount}</p>

                </div>

            )}

            <footer style={{ marginTop: 50 }}>
                <a
                    href="https://digitalheroesco.com"
                    target="_blank"
                    rel="noreferrer"
                >
                    Built for Digital Heroes Training Task
                </a>
            </footer>

        </div>

    );

}

export default App;