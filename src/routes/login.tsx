import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LanguageProvider, useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageToggle } from "@/components/auth/LanguageToggle";
import { LoginForm } from "@/components/auth/LoginForm";
import { SuccessCard } from "@/components/auth/SuccessCard";
import { t } from "@/lib/i18n/translations";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Bangoma / সাইন ইন" },
      { name: "description", content: "Bilingual sign-in for the Bangoma academic library and archives." },
    ],
  }),
  component: () => (
    <LanguageProvider>
      <LoginPage />
    </LanguageProvider>
  ),
});

function LoginPage() {
  const { lang } = useLanguage();
  const [success, setSuccess] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="font-serif text-xl tracking-tight">
          {t("brand", "en")} <span className="text-muted-foreground">| {t("brand", "bn")}</span>
        </div>
        <LanguageToggle />
      </header>

      <main className="mx-auto flex max-w-md flex-col px-6 py-12 sm:py-20">
        <div className="rounded-2xl border border-border bg-card/70 p-8 shadow-sm backdrop-blur-sm sm:p-10">
          {success ? (
            <SuccessCard onContinue={() => setSuccess(false)} />
          ) : (
            <>
              <div className="mb-8 space-y-2">
                <h1 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                  {t("welcome", "en")}
                </h1>
                <h2 className="font-serif text-2xl text-muted-foreground">
                  {t("welcome", "bn")}
                </h2>
                <p className="pt-2 text-sm text-muted-foreground">{t("subtitle", "en")}</p>
                <p className="text-sm text-muted-foreground">{t("subtitle", "bn")}</p>
              </div>
              <LoginForm onSuccess={() => setSuccess(true)} />
              <div className="mt-8 border-t border-border pt-6 text-center text-sm">
                <p className="text-muted-foreground">
                  {t("newTo", lang)}{" "}
                  <a href="#" className="font-medium text-primary hover:underline">
                    {t("signUp", lang)}
                  </a>
                </p>
              </div>
            </>
          )}
        </div>

        <footer className="mt-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {t("brand", "en")} · {t("brand", "bn")}
        </footer>
      </main>
    </div>
  );
}
