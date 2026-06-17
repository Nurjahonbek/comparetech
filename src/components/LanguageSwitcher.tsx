import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "en", flag: "🇺🇸" },
  { code: "uz", flag: "🇺🇿" },
  { code: "ru", flag: "🇷🇺" },
] as const;

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1.5 text-muted-foreground hover:text-foreground px-2"
          data-testid="button-lang-switcher"
          aria-label="Switch language"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium hidden sm:inline">
            {t(`lang.${current.code}` as Parameters<typeof t>[0])}
          </span>
          <span className="text-base sm:hidden">{current.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {LANGUAGES.map(({ code, flag }) => (
          <DropdownMenuItem
            key={code}
            className="gap-2 cursor-pointer"
            data-testid={`lang-option-${code}`}
            onClick={() => i18n.changeLanguage(code)}
          >
            <span>{flag}</span>
            <span className={i18n.language === code ? "font-semibold text-primary" : ""}>
              {t(`lang.${code}` as Parameters<typeof t>[0])}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
