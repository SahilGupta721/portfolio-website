// Add a tool: { name: "Tool name", icon: "SiSomething", color: "#hex" }
// match: extra spellings used in data/projects.js technologies
// short: text shown in the tile when there is no icon (e.g. "MCP")
// icon is optional – browse names at https://react-icons.github.io/react-icons/icons/si/
export const skills = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript", icon: "SiJavascript", color: "#E5B700" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "Python", icon: "SiPython", color: "#3776AB" },
      { name: "Java", icon: "SiOpenjdk", color: "#E76F00" },
      { name: "C#", icon: "TbBrandCSharp", color: "#68217A" },
      { name: "SQL", icon: "TbSql", color: "#4B5563" },
      { name: "HTML", icon: "SiHtml5", color: "#E34F26", match: ["html5"], exact: true },
      { name: "CSS", icon: "SiCss", color: "#663399", match: ["css3"], exact: true },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", icon: "SiReact", color: "#0EA5C6", match: ["react.js"] },
      { name: "Next.js", icon: "SiNextdotjs", color: "#111827" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "Three.js", icon: "SiThreedotjs", color: "#111827" },
      { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#5FA04E" },
      { name: "Express", icon: "SiExpress", color: "#111827" },
      { name: "FastAPI", icon: "SiFastapi", color: "#009688" },
      { name: "Firebase", icon: "SiFirebase", color: "#DD2C00" },
      { name: "Auth0", icon: "SiAuth0", color: "#EB5424" },
    ],
  },
  {
    category: "AI & ML",
    items: [
      { name: "Gemini", icon: "SiGooglegemini", color: "#8E75B2", match: ["google-gemini"] },
      { name: "OpenAI", icon: "SiOpenai", color: "#111827" },
      { name: "Cohere", short: "Co", match: ["cohere llm"] },
      { name: "LangChain", icon: "SiLangchain", color: "#1C3C3C" },
      { name: "MCP", icon: "SiModelcontextprotocol", color: "#111827" },
      { name: "PyTorch", icon: "SiPytorch", color: "#EE4C2C" },
      { name: "scikit-learn", icon: "SiScikitlearn", color: "#F7931E" },
      { name: "Hugging Face", icon: "SiHuggingface", color: "#E8B400" },
      { name: "YOLOv8", short: "YOLO" },
      { name: "OpenCV", icon: "SiOpencv", color: "#5C3EE8" },
      { name: "ElevenLabs", icon: "SiElevenlabs", color: "#111827" },
    ],
  },
  {
    category: "Data",
    items: [
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
      { name: "Oracle", short: "ORCL" },
      { name: "Pandas", icon: "SiPandas", color: "#150458" },
      { name: "NumPy", icon: "SiNumpy", color: "#013243" },
      { name: "Power BI", icon: "TbChartBar", color: "#D9A800" },
    ],
  },
  {
    category: "Cloud & Tools",
    items: [
      { name: "Google Cloud", icon: "SiGooglecloud", color: "#4285F4" },
      { name: "Azure", icon: "TbBrandAzure", color: "#0078D4" },
      { name: "Vercel", icon: "SiVercel", color: "#111827" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "GitHub", icon: "SiGithub", color: "#111827" },
      { name: "GitHub Actions", icon: "SiGithubactions", color: "#2088FF" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
      { name: "Jira", icon: "SiJira", color: "#0052CC" },
      { name: "VS Code", icon: "VscVscode", color: "#007ACC" },
    ],
  },
];
