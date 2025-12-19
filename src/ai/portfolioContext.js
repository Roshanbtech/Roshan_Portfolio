import { Bio, skills, projects, experiences, education } from "../data/constants";

export function buildPortfolioContext() {
  const skillsBlock = (skills || [])
    .slice(0, 7)
    .map((g) => `${g.title}: ${(g.skills || []).map((s) => s.name).slice(0, 12).join(", ")}`)
    .join("\n");

  const majorProjects = (projects || [])
    .filter((p) => p.category === "major")
    .slice(0, 8)
    .map((p) => {
      const tags = (p.tags || []).slice(0, 12).join(", ");
      return `- ${p.title}\n  ${p.description}\n  Tech: ${tags}\n  Live: ${p.webapp || "N/A"}\n  GitHub: ${p.github || "N/A"}`;
    })
    .join("\n");

  const expBlock = (experiences || [])
    .slice(0, 6)
    .map((e) => `- ${e.role || ""} @ ${e.company || ""} (${e.date || ""})`)
    .join("\n");

  const eduBlock = (education || [])
    .slice(0, 4)
    .map((e) => `- ${e.degree || ""} @ ${e.school || ""} (${e.date || ""})`)
    .join("\n");

  return [
    `Name: ${Bio?.name || "Roshan Reji"}`,
    `Roles: ${(Bio?.roles || []).join(", ")}`,
    `Summary: ${Bio?.description || ""}`,
    `GitHub: ${Bio?.github || ""}`,
    `LinkedIn: ${Bio?.linkedin || ""}`,
    `Email: ${Bio?.mail || ""}`,
    "",
    "Skills:",
    skillsBlock,
    "",
    "Major Projects:",
    majorProjects,
    "",
    "Experience:",
    expBlock,
    "",
    "Education:",
    eduBlock,
  ].join("\n");
}
