import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Subtopic, SubtopicId } from "@/lib/mcq/types";

interface Props {
  value: SubtopicId;
  onChange: (v: SubtopicId) => void;
  subtopics: Subtopic[];
}

export function SubtopicDropdown({ value, onChange, subtopics }: Props) {
  const { lang } = useLanguage();
  return (
    <div className="relative inline-block w-full max-w-sm">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SubtopicId)}
        className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-card px-4 py-3 pr-10 font-serif text-base text-foreground shadow-sm transition hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        {subtopics.map((s) => (
          <option key={s.id} value={s.id}>
            {lang === "en" ? s.en : s.bn}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}
