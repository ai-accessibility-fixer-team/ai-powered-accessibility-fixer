
import { Link, useParams } from "react-router";
import { issues } from "../data/issues";
import ReviewActions from "../components/ReviewActions";

const styles = {
  "+": ["bg-green-100 text-green-900", "Added: "],
  "-": ["bg-red-100 text-red-900", "Removed: "],
  " ": ["", ""],
};

export default function DiffViewer() {
  const { issueId } = useParams();

  // Match both numeric and string IDs
  const issue = issues.find(
    (item) => String(item.id) === String(issueId)
  );

  // Handle missing issue
  if (!issue) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <h1 className="text-xl font-bold text-red-600">
          Issue not found
        </h1>
        <p className="mt-2 text-gray-600">
          The requested accessibility issue does not exist.
        </p>
        <Link
          to="/issues"
          className="mt-4 inline-block text-indigo-700 underline"
        >
          Back to Issues
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl p-4">

      {/* Back navigation */}
      <Link
        to={`/issues/${issue.id}`}
        className="text-indigo-700 underline"
      >
        Back to Fix Details
      </Link>

      {/* Page heading */}
      <h1 className="mt-3 text-2xl font-bold text-gray-900">
        Review Changes
      </h1>

      {/* File information */}
      <p className="mt-2 break-all text-gray-600">
        {issue.file}, line {issue.line}
      </p>

      {/* Code difference */}
      <pre
        tabIndex={0}
        aria-label="Code changes"
        className="mt-4 overflow-x-auto rounded-lg border border-gray-300 py-2 text-sm"
      >
        {(issue.diff || []).map((line, index) => {
          const symbol = line[0];
          const [color, label] = styles[symbol] || ["", ""];

          return (
            <div
              key={index}
              className={`px-3 py-1 ${color}`}
            >
              <span className="sr-only">{label}</span>
              <span aria-hidden="true">{symbol} </span>
              {line.slice(1)}
            </div>
          );
        })}
      </pre>

      {/* Explanation */}
      <h2 className="mt-5 font-semibold text-gray-900">
        What Changed and Why
      </h2>

      <p className="mt-2 text-gray-700">
        {issue.reason || "No explanation available."}
      </p>

      {/* AI confidence */}
      <p className="mt-3 text-gray-700">
        AI Confidence: {issue.confidence ?? "N/A"}
        {issue.confidence != null ? "%" : ""}
      </p>

      {/* Review actions */}
      <div className="mt-5">
        <ReviewActions
          key={issue.id}
          issueId={issue.id}
        />
      </div>

      {/* Pull request navigation */}
      <Link
        to="/pull-request"
        className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
      >
        Continue to Pull Request
      </Link>

    </div>
  );
}