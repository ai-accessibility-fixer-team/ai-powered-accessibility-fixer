import { useState } from "react";
import ReviewActions from "../components/ReviewActions";

export default function PullRequest() {
  // Store the Pull Request status
  const [prStatus, setPrStatus] = useState("Not Created");

  // Sample project information
  const repositoryName = "ai-powered-accessibility-fixer";
  const sourceBranch = "feature/accessibility-fixes";
  const targetBranch = "main";

  // Sample accessibility fixes
  const fixes = [
    {
      id: 1,
      title: "Added missing alt text",
      file: "src/components/Header.jsx",
      status: "Fixed",
    },
    {
      id: 2,
      title: "Added keyboard support",
      file: "src/pages/DashboardPage.jsx",
      status: "Fixed",
    },
    {
      id: 3,
      title: "Improved form labels",
      file: "src/pages/LoginPage.jsx",
      status: "Fixed",
    },
  ];

  // Simulate creating a Pull Request
  const handleCreatePR = () => {
    setPrStatus("Created");
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Pull Request
        </h1>

        <p className="mt-2 text-slate-600">
          Review accessibility fixes before submitting your changes.
        </p>
      </div>

      {/* Pull Request Status */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Fix accessibility issues in frontend
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Repository: {repositoryName}
            </p>
          </div>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {prStatus}
          </span>
        </div>
      </div>

      {/* Repository and Branch Information */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Repository Information
        </h2>

        <p className="mb-3 text-slate-700">
          <span className="font-medium">Repository:</span>{" "}
          {repositoryName}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg bg-slate-100 px-3 py-2">
            <p className="text-xs text-slate-500">Source Branch</p>
            <p className="font-medium text-slate-800">
              {sourceBranch}
            </p>
          </div>

          <span className="text-slate-400">→</span>

          <div className="rounded-lg bg-slate-100 px-3 py-2">
            <p className="text-xs text-slate-500">Target Branch</p>
            <p className="font-medium text-slate-800">
              {targetBranch}
            </p>
          </div>
        </div>
      </div>

      {/* Accessibility Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Accessibility Summary
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-green-700">Fixed Issues</p>
            <p className="mt-1 text-2xl font-bold text-green-800">
              3
            </p>
          </div>

          <div className="rounded-lg bg-yellow-50 p-4">
            <p className="text-sm text-yellow-700">Pending Issues</p>
            <p className="mt-1 text-2xl font-bold text-yellow-800">
              0
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-blue-700">Files Changed</p>
            <p className="mt-1 text-2xl font-bold text-blue-800">
              {fixes.length}
            </p>
          </div>

        </div>
      </div>

      {/* Changed Files */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Changed Files
        </h2>

        <div className="space-y-3">
          {fixes.map((fix) => (
            <div
              key={fix.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
            >
              <div>
                <p className="font-medium text-slate-800">
                  {fix.title}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {fix.file}
                </p>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                {fix.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Suggested Fix */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Review Suggested Fix
        </h2>

        <p className="mb-3 text-sm text-slate-600">
          Review the suggested accessibility fix before creating
          the Pull Request.
        </p>

        <ReviewActions issueId={101} />
      </div>

      {/* Create Pull Request */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="font-semibold text-slate-900">
            Ready to submit?
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            Create a Pull Request for the reviewed changes.
          </p>
        </div>

        <button
          onClick={handleCreatePR}
          disabled={prStatus === "Created"}
          className="rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {prStatus === "Created"
            ? "Pull Request Created"
            : "Create Pull Request"}
        </button>
      </div>

    </div>
  );
}
