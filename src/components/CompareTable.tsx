import { useTranslation } from "react-i18next";
import { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Check, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface CompareTableProps {
  products: Product[];
  onRemove: (id: string) => void;
}

type CharacteristicKey = keyof Omit<Product, "id" | "name" | "brand">;

export function CompareTable({ products, onRemove }: CompareTableProps) {
  const { t } = useTranslation();

  if (products.length === 0) return null;

  const characteristics: {
    key: CharacteristicKey;
    labelKey: string;
    isBoolean?: boolean;
    isCurrency?: boolean;
  }[] = [
    { key: "price",     labelKey: "characteristics.price",     isCurrency: true },
    { key: "rating",    labelKey: "characteristics.rating" },
    { key: "display",   labelKey: "characteristics.display" },
    { key: "processor", labelKey: "characteristics.processor" },
    { key: "ram",       labelKey: "characteristics.ram" },
    { key: "storage",   labelKey: "characteristics.storage" },
    { key: "battery",   labelKey: "characteristics.battery" },
    { key: "weight",    labelKey: "characteristics.weight" },
    { key: "inStock",   labelKey: "characteristics.inStock",   isBoolean: true },
  ];

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  const hasDifference = (key: CharacteristicKey) => {
    if (products.length <= 1) return false;
    const first = products[0][key];
    return products.some((p) => p[key] !== first);
  };

  return (
    <div
      className="w-full overflow-x-auto rounded-xl border border-border bg-card shadow-sm"
      data-testid="compare-table"
    >
      <table className="w-full text-sm text-left" style={{ minWidth: "560px" }}>
        {/* ── HEAD ── */}
        <thead>
          <tr className="border-b border-border bg-muted/30">
            {/* Sticky label column */}
            <th className="sticky left-0 z-10 bg-muted/50 backdrop-blur-sm p-3 sm:p-4 w-32 sm:w-44 font-medium text-muted-foreground uppercase tracking-wider text-[10px] sm:text-xs border-r border-border/50">
              {t("table.feature")}
            </th>

            {products.map((product) => (
              <th
                key={product.id}
                className="p-3 sm:p-4 min-w-[160px] sm:min-w-[200px] border-l border-border/50"
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] font-mono tracking-widest text-muted-foreground uppercase mb-0.5 sm:mb-1">
                      {product.brand}
                    </div>
                    <div
                      className="font-semibold text-foreground text-sm sm:text-base leading-tight truncate max-w-[120px] sm:max-w-none"
                      data-testid={`table-header-${product.id}`}
                    >
                      {product.name}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-muted-foreground hover:text-destructive -mr-1 -mt-1"
                    onClick={() => onRemove(product.id)}
                    data-testid={`button-remove-${product.id}`}
                    aria-label={t("table.removeAriaLabel", { name: product.name })}
                  >
                    <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Button>
                </div>
              </th>
            ))}

            {/* Empty placeholder columns */}
            {Array.from({ length: Math.max(0, 3 - products.length) }).map((_, i) => (
              <th
                key={`empty-head-${i}`}
                className="p-3 sm:p-4 min-w-[160px] sm:min-w-[200px] border-l border-border/50"
              >
                <div className="flex items-center justify-center text-muted-foreground/25 border-2 border-dashed border-border/40 rounded-lg p-3 sm:p-4">
                  <span className="text-[10px] uppercase tracking-wider font-mono">
                    {t("comparison.emptySlot")}
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* ── BODY ── */}
        <tbody className="divide-y divide-border">
          {characteristics.map(({ key, labelKey, isBoolean, isCurrency }) => {
            const differs = hasDifference(key);

            return (
              <tr
                key={key}
                className={cn(
                  "group transition-colors",
                  differs ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-muted/40",
                )}
                data-testid={`row-${key}`}
              >
                {/* Sticky label cell */}
                <td
                  className={cn(
                    "sticky left-0 z-10 backdrop-blur-sm border-r border-border/50",
                    "p-3 sm:p-4 text-xs sm:text-sm font-medium text-muted-foreground",
                    differs ? "bg-primary/5" : "bg-card group-hover:bg-muted/40",
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    {t(labelKey as Parameters<typeof t>[0])}
                    {differs && (
                      <span
                        className="inline-flex h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                        title={t("table.diffTooltip")}
                      />
                    )}
                  </div>
                </td>

                {products.map((product) => (
                  <td
                    key={`${product.id}-${key}`}
                    className={cn(
                      "p-3 sm:p-4 border-l border-border/50 text-xs sm:text-sm",
                      differs ? "font-medium text-foreground" : "text-muted-foreground",
                    )}
                    data-testid={`cell-${product.id}-${key}`}
                  >
                    {isBoolean ? (
                      product[key] ? (
                        <div className="flex items-center text-green-600 dark:text-green-500 gap-1.5 font-medium">
                          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          <span>{t("table.inStock")}</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-muted-foreground gap-1.5">
                          <XCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          <span>{t("table.outOfStock")}</span>
                        </div>
                      )
                    ) : isCurrency ? (
                      <span className="font-mono text-xs sm:text-sm">
                        {formatter.format(product[key] as number)}
                      </span>
                    ) : (
                      <span className={cn(key === "rating" && "font-mono")}>
                        {key === "rating"
                          ? t("table.ratingFormat", { value: product[key] })
                          : String(product[key])}
                      </span>
                    )}
                  </td>
                ))}

                {Array.from({ length: Math.max(0, 3 - products.length) }).map((_, i) => (
                  <td
                    key={`empty-cell-${i}`}
                    className="p-3 sm:p-4 border-l border-border/50 bg-background/10"
                  />
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
