export const queryKeys = {
  projects: ["projects"] as const,
  projectList: (category: string) => ["projects", { category }] as const,
  services: ["services"] as const,
  videos: ["videos"] as const,
  inquiries: ["inquiries"] as const,
};
