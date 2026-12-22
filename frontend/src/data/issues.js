
export const issues = [
  {
    id: "1",
    title: "Missing Alt Text",
    severity: "High",
    file: "src/App.jsx",
    line: 25,
    description:
      "An image does not have alternative text for screen reader users.",
    reason:
      "Alternative text helps users who cannot see an image understand its purpose.",
    confidence: 95,
    diff: [
      '-<img src="/logo.png" />',
      '+<img src="/logo.png" alt="Company logo" />',
    ],
  },
  {
    id: "2",
    title: "Missing Form Label",
    severity: "Medium",
    file: "src/components/Login.jsx",
    line: 42,
    description: "An input field does not have an associated label.",
    reason:
      "A label helps users understand what information an input field requires.",
    confidence: 92,
    diff: [
      '-<input type="email" />',
      '+<label htmlFor="email">Email</label>',
      '+<input id="email" type="email" />',
    ],
  },
  {
    id: "3",
    title: "Inaccessible Click Event",
    severity: "High",
    file: "src/components/Navbar.jsx",
    line: 18,
    description: "A clickable element lacks appropriate keyboard interaction.",
    reason:
      "Interactive controls should be usable with a keyboard as well as a mouse.",
    confidence: 89,
    diff: [
      '-<div onClick={handleClick}>Open</div>',
      '+<button onClick={handleClick}>Open</button>',
    ],
  },
  {
    id: "4",
    title: "Empty Link",
    severity: "Low",
    file: "src/components/Footer.jsx",
    line: 56,
    description: "A link does not contain accessible text.",
    reason:
      "Meaningful link text helps users understand the link destination.",
    confidence: 96,
    diff: [
      '-<a href="/about"></a>',
      '+<a href="/about">About us</a>',
    ],
  },
];

export const badge = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-green-100 text-green-700",
};
//Add sample issue data