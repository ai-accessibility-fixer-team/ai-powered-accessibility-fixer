
import { useState } from "react";

export default function ReviewActions({ issueId }) {
  const [status, setStatus] = useState("Pending");

  const handleApprove = () => {
    setStatus("Approved");
  };

  const handleReject = () => {
    setStatus("Rejected");
  };

  return (
    <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
      <h2 className="mb-3 font-semibold">Review Suggested Fix</h2>

      {status === "Pending" ? (
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleApprove}
            className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
          >
            Approve Fix
          </button>

          <button
            onClick={handleReject}
            className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
          >
            Reject Fix
          </button>
        </div>
      ) : (
        <p className="font-medium" role="status">
          Fix #{issueId} has been {status.toLowerCase()}.
        </p>
      )}

      <p className="mt-3 text-sm text-gray-500">
        Current review status: {status}
      </p>
    </div>
  );
}
