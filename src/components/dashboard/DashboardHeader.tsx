import { Link, useRouterState } from "@tanstack/react-router";
import { LanguageToggle } from "@/components/auth/LanguageToggle";
import { ThemeToggle } from "@/components/dashboard/ThemeToggle";
import { t } from "@/lib/i18n/translations";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const navItems = [
  { to: "/dashboard", key: "dashboard" as const },
  { to: "/dashboard/weekly-competition", key: "courses" as const },
  { to: "/dashboard/tailored-exam", key: "research" as const },
  { to: "/dashboard/dynamic-book", key: "library" as const },
];

export function DashboardHeader() {
  const { lang } = useLanguage();
  const { location } = useRouterState();

  return (
    <header className="border-b border-border/60 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/dashboard" className="font-serif text-2xl tracking-tight text-primary sm:text-3xl">
          {t("brand", "en")} <span className="text-muted-foreground">| {t("brand", "bn")}</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navItems.map((item) => {
            const active =
              item.to === "/dashboard"
                ? location.pathname === "/dashboard"
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative pb-1 transition-colors ${
                  active
                    ? "font-medium text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(item.key, lang)}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
