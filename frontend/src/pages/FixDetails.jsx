import { useState } from "react";
import "./FixDetails.css";
import { Link } from "react-router";

function FixDetails() {

  const [status, setStatus] = useState("pending");

  // Sample accessibility issue
  const issue = {
    title: "Missing Alt Text",
    file: "src/components/Header.jsx",
    line: 12,

    originalCode: `<img src="logo.png" />`,

    fixedCode: `<img src="logo.png" alt="Company Logo" />`,

    explanation:
      "The image was missing alternative text. Adding an alt attribute helps screen readers describe the image to visually impaired users.",

    confidence: 95
  };

  return (
    <div className="fix-container">

      <h1>AI Fix Details</h1>

      <p className="fix-subtitle">
        Review the suggested accessibility correction
        before accepting it.
      </p>

      {/* Issue Information */}
      <div className="issue-info">
        <h2>{issue.title}</h2>
        <p>File: {issue.file}</p>
        <p>Line: {issue.line}</p>
      </div>

      {/* Original Code */}
      <div className="code-section">
        <h3>Original Code</h3>
        <pre>
          <code>{issue.originalCode}</code>
        </pre>
      </div>

      {/* Fixed Code */}
      <div className="code-section">
        <h3>Suggested Fixed Code</h3>
        <pre>
          <code>{issue.fixedCode}</code>
        </pre>
      </div>

      {/* AI Explanation */}
      <div className="explanation-section">
        <h3>AI Explanation</h3>
        <p>{issue.explanation}</p>
      </div>

      {/* Confidence Score */}
      <div className="confidence-section">
        <h3>Confidence Score</h3>

        <div className="confidence-bar">
          <div
            className="confidence-fill"
            style={{ width: `${issue.confidence}%` }}
          />
        </div>

        <p>{issue.confidence}% Confidence</p>
      </div>

      {/* Approve / Reject */}
      <div className="action-buttons">

        <button
          className="approve-btn"
          onClick={() => setStatus("approved")}
          disabled={status !== "pending"}
        >
          Approve Fix
        </button>

        <button
          className="reject-btn"
          onClick={() => setStatus("rejected")}
          disabled={status !== "pending"}
        >
          Reject Fix
        </button>

      </div>

      {status === "approved" && (
        <p className="status-message success">
          Fix approved successfully!
        </p>
      )}

      {status === "rejected" && (
        <p className="status-message rejected">
          Fix rejected.
        </p>
      )}

      {/* Review Changes Link */}
    <Link
    to={`/issues/1/diff`}
    className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
    >
        Review Changes
    </Link>

    </div>
  );
}

export default FixDetails;