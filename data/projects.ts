export const projects = [
  "Search Term Performance Dashboard",
  "Retail Analytics Dashboard",
  "Customer Insights Dashboard",
  "Healthcare Analytics",
  "Finance Analytics",
  "Power BI Dashboards",
  "Looker Dashboards",
  "BigQuery Data Warehouse"
].map((title, index) => ({
  title,
  overview: "A production-style analytics solution focused on executive visibility, operational clarity, and measurable business outcomes.",
  problem: "Teams had scattered reporting, slow decision loops, and inconsistent KPI definitions across business functions.",
  solution: "Built a governed data model, interactive dashboard layer, and performance-focused metrics experience.",
  technologies: index % 2 === 0 ? ["Looker", "LookML", "BigQuery", "SQL"] : ["Power BI", "DAX", "SQL", "Python"],
  impact: ["Reduced reporting effort by 60%", "Improved KPI trust", "Enabled faster stakeholder reviews"]
}));
