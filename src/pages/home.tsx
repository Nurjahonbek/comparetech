import { useTranslation } from "react-i18next";
import { products } from "@/data/products";
import { useCompare } from "@/hooks/use-compare";
import { ProductCard } from "@/components/ProductCard";
import { CompareTable } from "@/components/CompareTable";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Layers, ArrowDown, GitCompareArrows } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const { t } = useTranslation();
  const { selectedIds, toggleSelection, removeProduct, clearAll } = useCompare();
  const selectedProducts = products.filter((p) => selectedIds.includes(p.id));

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground">
      {/* ── Header ───────────────────────────────────────────────────── */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-primary/10 p-1.5 sm:p-2 rounded-lg text-primary">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">{t("appName")}</h1>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Selection count — hidden on very small screens, shown on sm+ */}
            <span
              className="hidden sm:inline text-sm font-medium text-muted-foreground"
              data-testid="status-selection-count"
            >
              {t("header.selected", { count: selectedIds.length })}
            </span>

            {selectedIds.length > 0 && (
              <>
                <Separator orientation="vertical" className="hidden sm:block h-4" />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                  className="h-8 text-xs sm:text-sm text-muted-foreground hover:text-destructive px-2 sm:px-3"
                  data-testid="button-clear-all"
                >
                  {t("header.clear")}
                </Button>
              </>
            )}

            <Separator orientation="vertical" className="h-5" />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-8 sm:pt-10 pb-28 sm:pb-24 space-y-12 sm:space-y-16">
        {/* ── Comparison Zone ──────────────────────────────────────── */}
        {selectedProducts.length > 0 ? (
          <section
            className="space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
            data-testid="section-comparison"
          >
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              {t("comparison.title")}
            </h2>
            <CompareTable products={selectedProducts} onRemove={removeProduct} />
          </section>
        ) : (
          <section
            className="flex flex-col items-center justify-center py-10 sm:py-14 gap-3 text-muted-foreground animate-in fade-in duration-500"
            data-testid="section-comparison-empty"
          >
            <div className="bg-muted/40 rounded-full p-4">
              <Layers className="w-7 h-7 sm:w-8 sm:h-8 opacity-40" />
            </div>
            <p className="text-sm font-medium text-center px-4">{t("comparison.addProduct")}</p>
            <ArrowDown className="w-4 h-4 opacity-50 animate-bounce" />
          </section>
        )}

        {/* ── Catalog Zone ─────────────────────────────────────────── */}
        <section className="space-y-5 sm:space-y-6" data-testid="section-catalog">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              {t("catalog.title")}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">{t("catalog.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSelected={selectedIds.includes(product.id)}
                onToggle={toggleSelection}
              />
            ))}
          </div>
        </section>
      </main>

      {/* ── Mobile sticky compare bar ────────────────────────────────── */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-40 sm:hidden",
          "border-t border-border/60 bg-card/95 backdrop-blur-xl",
          "transition-all duration-300",
          selectedIds.length > 0 ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm">
            <GitCompareArrows className="w-4 h-4 text-primary" />
            <span
              className="font-medium"
              data-testid="status-selection-count-mobile"
            >
              {t("header.selected", { count: selectedIds.length })}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="h-8 text-xs text-muted-foreground hover:text-destructive"
          >
            {t("header.clear")}
          </Button>
        </div>
      </div>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-border/40">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between text-xs text-muted-foreground/50">
          <span>{t("appName")}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
