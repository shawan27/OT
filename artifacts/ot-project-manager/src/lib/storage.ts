import { DEMO_PROJECTS, Project } from "./demo-data";

const PROJECTS_KEY = "otpm_projects";
const AUTH_KEY = "otpm_auth";
const SETTINGS_KEY = "otpm_settings";

export interface AppSettings {
  companyName: string;
  currencySymbol: string;
  defaultGst: number;
  defaultMargin: number;
  defaultRiskBuffer: number;
}

export const defaultSettings: AppSettings = {
  companyName: "Demo MedBuild Solutions",
  currencySymbol: "₹",
  defaultGst: 18,
  defaultMargin: 25,
  defaultRiskBuffer: 5,
};

export function getProjects(): Project[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (raw) return JSON.parse(raw);
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(DEMO_PROJECTS));
    return DEMO_PROJECTS;
  } catch {
    return DEMO_PROJECTS;
  }
}

export function saveProjects(projects: Project[]): void {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function getProject(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id);
}

export function upsertProject(project: Project): void {
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    projects[idx] = project;
  } else {
    projects.unshift(project);
  }
  saveProjects(projects);
}

export function deleteProject(id: string): void {
  const projects = getProjects().filter((p) => p.id !== id);
  saveProjects(projects);
}

export function getAuth(): boolean {
  return localStorage.getItem(AUTH_KEY) === "true";
}

export function setAuth(val: boolean): void {
  localStorage.setItem(AUTH_KEY, val ? "true" : "false");
}

export function getSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...defaultSettings, ...JSON.parse(raw) };
    return defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
