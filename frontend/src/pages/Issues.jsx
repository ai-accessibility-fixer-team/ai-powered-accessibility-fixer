
import { useState } from "react";
import { Link } from "react-router";

function Issues() {

  // Sample repository information
  const repository = {
    name: "accessibility-project",
    owner: "my-github-account"
  };

  // Sample accessibility issues
  const [issues] = useState([
    {
      id: 1,
      title: "Missing Alt Text",
      description:
        "An image element does not contain an alt attribute. Screen readers cannot describe this image to visually impaired users.",
      severity: "High",
      file: "src/App.jsx",
      line: 25
    },
    {
      id: 2,
      title: "Missing Form Label",
      description:
        "An input field does not have an associated label. Users relying on assistive technologies may not understand its purpose.",
      severity: "Medium",
      file: "src/components/Login.jsx",
      line: 42
    },
    {
      id: 3,
      title: "Inaccessible Click Event",
      description:
        "A clickable element does not have an appropriate keyboard interaction.",
      severity: "High",
      file: "src/components/Navbar.jsx",
      line: 18
    },
    {
      id: 4,
      title: "Empty Link",
      description:
        "An anchor element does not contain accessible text.",
      severity: "Low",
      file: "src/components/Footer.jsx",
      line: 56
    }
  ]);

  // Calculate total issues
  const totalIssues = issues.length;

  // Count issues by severity
  const highIssues = issues.filter(
    (issue) => issue.severity === "High"
  ).length;

  const mediumIssues = issues.filter(
    (issue) => issue.severity === "Medium"
  ).length;

  const lowIssues = issues.filter(
    (issue) => issue.severity === "Low"
  ).length;

  // Severity badge styling
  const getSeverityClass = (severity) => {
    switch (severity) {
      case "High":
        return "severity-high";

      case "Medium":
        return "severity-medium";

      case "Low":
        return "severity-low";

      default:
        return "";
    }
  };

  // View Fix button action
  const handleViewFix = (issue) => {
    setSelectedIssue(issue);

    alert(
      `Selected issue: ${issue.title}\nFile: ${issue.file}\nLine: ${issue.line}`
    );
  };

  return (
    <div className="issues-page">

      {/* Page Heading */}

      <div className="issues-header">

        <div>
          <h1>Accessibility Issues</h1>

          <p>
            Review accessibility problems detected in your repository.
          </p>
        </div>

      </div>


      {/* Repository Information */}

      <div className="repository-info">

        <div>
          <span className="info-label">Repository</span>

          <h3>
            {repository.owner}/{repository.name}
          </h3>
        </div>

        <span className="repository-status">
          Scan Completed
        </span>

      </div>


      {/* Total Issues and Severity Summary */}

      <div className="issue-summary">

        <div className="summary-card total-card">
          <span>Total Issues</span>
          <h2>{totalIssues}</h2>
        </div>

        <div className="summary-card high-card">
          <span>High Severity</span>
          <h2>{highIssues}</h2>
        </div>

        <div className="summary-card medium-card">
          <span>Medium Severity</span>
          <h2>{mediumIssues}</h2>
        </div>

        <div className="summary-card low-card">
          <span>Low Severity</span>
          <h2>{lowIssues}</h2>
        </div>

      </div>


      {/* Detected Issues List */}

      <div className="issues-section">

        <div className="section-heading">

          <h2>Detected Issues</h2>

          <span>{totalIssues} issues found</span>

        </div>


        {issues.map((issue) => (

          <div className="issue-card" key={issue.id}>

            <div className="issue-card-header">

              <h3>{issue.title}</h3>

              <span
                className={`severity-badge ${getSeverityClass(
                  issue.severity
                )}`}
              >
                {issue.severity}
              </span>

            </div>


            <p className="issue-description">
              {issue.description}
            </p>


            {/* File and Line Information */}

            <div className="issue-meta">

              <span>
                <strong>File:</strong> {issue.file}
              </span>

              <span>
                <strong>Line:</strong> {issue.line}
              </span>

            </div>


            {/* View Fix Button */}

           <Link 
           to={`/issues/${issue.id}/fix`}
           className="view-fix-btn inline-block"
           >
            View Fix →
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Issues;
