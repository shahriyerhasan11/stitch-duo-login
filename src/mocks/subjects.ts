import type { Subject } from "@/types";

export const subjects: Subject[] = [
  { key: "bangla", name: "Bangla Literature", icon: "ti-feather", color: "#0891B2", tint: "#E0F7FB" },
  { key: "english", name: "English Grammar", icon: "ti-abc", color: "#D97757", tint: "#FBE9E1" },
  { key: "bdaffairs", name: "Bangladesh Affairs", icon: "ti-flag", color: "#B58A3F", tint: "#FBF1DA" },
];

export function subjectOf(key: string): Subject | undefined {
  return subjects.find((s) => s.key === key);
}
