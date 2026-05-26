import { useState, type FormEvent } from "react";
import { authService } from "@/lib/auth/authService";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { t } from "@/lib/i18n/translations";

interface Props {
  onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: Props) {
  const { lang } = useLanguage();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authService.login({ identifier, password });
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label className="flex items-baseline gap-2 text-sm font-medium text-foreground">
          <span>{t("emailLabel", "en")}</span>
          <span className="text-muted-foreground">/ {t("emailLabel", "bn")}</span>
        </label>
        <input
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
          autoComplete="username"
          className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between">
          <label className="flex items-baseline gap-2 text-sm font-medium text-foreground">
            <span>{t("passwordLabel", "en")}</span>
            <span className="text-muted-foreground">/ {t("passwordLabel", "bn")}</span>
          </label>
          <button type="button" className="text-xs text-primary hover:underline">
            {t("forgot", lang)}
          </button>
        </div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:opacity-60"
      >
        {loading ? t("loggingIn", lang) : `${t("login", "en")} / ${t("login", "bn")}`}
      </button>
    </form>
  );
}
