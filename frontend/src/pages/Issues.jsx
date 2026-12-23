
import { useState } from "react";
import { Link } from "react-router";

function Issues() {
  const repository = {
    name: "accessibility-project",
    owner: "my-github-account",
  };

  const [issues] = useState([
    {
      id: 1,
      title: "Missing Alt Text",
      description:
        "An image element does not contain an alt attribute. Screen readers cannot describe this image to visually impaired users.",
      severity: "High",
      file: "src/App.jsx",
      line: 25,
    },
    {
      id: 2,
      title: "Missing Form Label",
      description:
        "An input field does not have an associated label. Users relying on assistive technologies may not understand its purpose.",
      severity: "Medium",
      file: "src/components/Login.jsx",
      line: 42,
    },
    {
      id: 3,
      title: "Inaccessible Click Event",
      description:
        "A clickable element does not have an appropriate keyboard interaction.",
      severity: "High",
      file: "src/components/Navbar.jsx",
      line: 18,
    },
    {
      id: 4,
      title: "Empty Link",
      description:
        "An anchor element does not contain accessible text.",
      severity: "Low",
      file: "src/components/Footer.jsx",
      line: 56,
    },
  ]);

  const totalIssues = issues.length;

  const highIssues = issues.filter(
    (issue) => issue.severity === "High"
  ).length;

  const mediumIssues = issues.filter(
    (issue) => issue.severity === "Medium"
  ).length;

  const lowIssues = issues.filter(
    (issue) => issue.severity === "Low"
  ).length;

  const severityStyles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-green-100 text-green-700",
  };

  const summaryCards = [
    {
      title: "Total Issues",
      count: totalIssues,
      style: "border-blue-500",
    },
    {
      title: "High Severity",
      count: highIssues,
      style: "border-red-500",
    },
    {
      title: "Medium Severity",
      count: mediumIssues,
      style: "border-amber-500",
    },
    {
      title: "Low Severity",
      count: lowIssues,
      style: "border-green-500",
    },
  ];

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
          Accessibility Issues
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Review accessibility problems detected in your repository.
        </p>
      </div>

      {/* Repository Information */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

        <div className="min-w-0">
          <span className="text-sm text-slate-500">
            Repository
          </span>

          <h3 className="mt-1 break-all text-lg font-semibold text-slate-800">
            {repository.owner}/{repository.name}
          </h3>
        </div>

        <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          Scan Completed
        </span>

      </div>

      {/* Issue Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {summaryCards.map((card) => (
          <div
            key={card.title}
            className={`rounded-xl border border-slate-200 border-l-4 ${card.style} bg-white p-5 shadow-sm`}
          >
            <p className="text-sm font-medium text-slate-500">
              {card.title}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {card.count}
            </h2>
          </div>
        ))}

      </div>

      {/* Detected Issues */}
      <section className="space-y-4">

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

          <h2 className="text-xl font-bold text-slate-800">
            Detected Issues
          </h2>

          <span className="text-sm text-slate-500">
            {totalIssues} issues found
          </span>

        </div>

        {issues.map((issue) => (

          <article
            key={issue.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >

            {/* Issue Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">

              <h3 className="text-lg font-semibold text-slate-800">
                {issue.title}
              </h3>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${severityStyles[issue.severity]}`}
              >
                {issue.severity}
              </span>

            </div>

            {/* Description */}
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {issue.description}
            </p>

            {/* File Information */}
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500 sm:flex-row sm:gap-6">

              <span className="break-all">
                <strong className="text-slate-700">File:</strong>{" "}
                {issue.file}
              </span>

              <span>
                <strong className="text-slate-700">Line:</strong>{" "}
                {issue.line}
              </span>

            </div>

            {/* View Fix */}
            <div className="mt-4">
              <Link
                to={`/issues/${issue.id}/fix`}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                View Fix →
              </Link>
            </div>

          </article>

        ))}

      </section>

    </div>
  );
}

export default Issues;