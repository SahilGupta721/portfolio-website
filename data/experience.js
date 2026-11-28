// points, summary and tags are optional – leave them out to show just role, company and dates.
// logo: optional path in /public (e.g. "/logos/savi.png"). Without one, initials are shown.
export const experience = [
  {
    company: "Savi Finance",
    role: "Software Developer Intern",
    dates: "June 2026 – Present",
    summary:
      "Strengthened Savi's MCP server, the AI layer that manages user accounts, fixing 6 real failure cases in how it reads amounts and account types and adding signed, single-use confirmations for risky changes, backed by 66 new Go tests. Also built Launch Control, a release command center that blocks launches with missing or stale commits, and shipped a SkipTheDishes integration for the Savi Chrome extension.",
    tags: ["Go", "TypeScript", "React", "JavaScript", "MCP"],
    initials: "SF",
    tile: "bg-[#e0f2fe] text-[#0369a1]",
    logo: null,
  },
  {
    company: "Electrium Mobility",
    role: "Web Developer",
    dates: "July 2026 – Present",
    summary:
      "Built the homepage metrics band and featured-projects showcase in React and TypeScript, driven by a typed data file so the team can update content without touching code. Also fixed the site's Tailwind breakpoint setup that was leaking mobile styles onto desktop, and rebuilt the Projects navigation.",
    tags: ["React", "TypeScript", "Docusaurus", "Tailwind CSS"],
    initials: "EM",
    tile: "bg-[#ecfccb] text-[#4d7c0f]",
    logo: null,
  },
  {
    company: "Centennial College",
    role: "Privacy Support Specialist",
    dates: "September 2026 – Present",
    summary:
      "Run Freedom of Information requests end to end under FIPPA, coordinating with business units to find responsive records. Maintain the FOI and privacy impact assessment trackers, and created privacy training and Cybersecurity Awareness Month presentations for staff.",
    initials: "CC",
    tile: "bg-[#fef3c7] text-[#b45309]",
    logo: null,
  },
  {
    company: "Government of Ontario",
    role: "Project Support Analyst (Co-op)",
    dates: "September 2025 – December 2025",
    summary:
      "Analyzed ~80,000 project and contractor records in Power BI and DAX to give teams more accurate reporting on tight deadlines. Documented 15+ workflows for a Planview system upgrade and validated Microsoft Fabric AI outputs across 200+ projects. Also ran data quality checks, and researched Power BI dashboard best practices and presented recommendations to senior stakeholders.",
    tags: ["Power BI", "DAX", "Excel", "Microsoft Fabric", "Planview", "Data Validation"],
    initials: "ON",
    tile: "bg-[#fde8e2] text-[#b64025]",
    logo: null,
  },
];
