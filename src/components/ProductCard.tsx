import { useTranslation } from "react-i18next";
import { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export function ProductCard({ product, isSelected, onToggle }: ProductCardProps) {
  const { t } = useTranslation();

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <Card
      className={cn(
        "relative flex flex-col transition-all duration-200 overflow-hidden",
        isSelected
          ? "ring-2 ring-primary border-primary bg-primary/5 shadow-md shadow-primary/10"
          : "hover:border-primary/50 hover:shadow-md hover:shadow-primary/5",
      )}
      data-testid={`card-product-${product.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div>
            <Badge
              variant="secondary"
              className="mb-2 text-xs font-mono tracking-tight text-muted-foreground uppercase"
            >
              {product.brand}
            </Badge>
            <CardTitle
              className="text-lg leading-tight"
              data-testid={`text-name-${product.id}`}
            >
              {product.name}
            </CardTitle>
          </div>
          {isSelected && (
            <div className="bg-primary text-primary-foreground p-1 rounded-full shadow-sm flex-shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pb-4 space-y-4 flex-grow">
        <div
          className="font-mono text-2xl font-bold tracking-tighter"
          data-testid={`text-price-${product.id}`}
        >
          {formatter.format(product.price)}
        </div>

        <div className="space-y-1.5 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 flex-shrink-0" />
            {product.processor}
          </p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 flex-shrink-0" />
            {product.ram} / {product.storage}
          </p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 flex-shrink-0" />
            {product.display}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              "inline-flex h-1.5 w-1.5 rounded-full flex-shrink-0",
              product.inStock ? "bg-green-500" : "bg-muted-foreground/40",
            )}
          />
          <span
            className={cn(
              product.inStock
                ? "text-green-600 dark:text-green-500 font-medium"
                : "text-muted-foreground",
            )}
          >
            {product.inStock ? t("card.inStock") : t("card.outOfStock")}
          </span>
        </div>
      </CardContent>

      <CardFooter className="pt-0 border-t border-border/50 bg-muted/20 px-6 py-4 mt-auto">
        <Button
          variant={isSelected ? "secondary" : "default"}
          className={cn(
            "w-full transition-all",
            isSelected &&
              "bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground",
          )}
          onClick={() => onToggle(product.id)}
          data-testid={`button-toggle-${product.id}`}
        >
          {isSelected ? (
            <>
              <X className="w-4 h-4 mr-2" />
              {t("card.remove")}
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              {t("card.compare")}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
