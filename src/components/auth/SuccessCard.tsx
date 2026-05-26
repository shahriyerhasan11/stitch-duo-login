import { CheckCircle2 } from "lucide-react";
import { t } from "@/lib/i18n/translations";

export function SuccessCard({ onContinue }: { onContinue?: () => void }) {
  return (
    <div className="space-y-5 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <div className="space-y-1">
        <h2 className="font-serif text-2xl text-foreground">
          {t("success", "en")} / {t("success", "bn")}
        </h2>
        <p className="text-sm text-muted-foreground">{t("successMsg", "en")}</p>
        <p className="text-sm text-muted-foreground">{t("successMsg", "bn")}</p>
      </div>
      <button
        onClick={onContinue}
        className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition hover:bg-primary/90"
      >
        {t("dashboard", "en")} / {t("dashboard", "bn")}
      </button>
    </div>
  );
}
