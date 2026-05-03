import Link from "next/link";
import { Product } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { CheckCircle2 } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="flex flex-col group hover:shadow-xl transition-all duration-300 overflow-hidden border-border/50">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        {product.isMainProduct && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> الخيار الأفضل
          </div>
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-xl text-foreground">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
          {product.shortDescription}
        </p>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-end gap-2 mb-4">
          <span className="text-3xl font-black text-primary">{product.price}</span>
          <span className="text-sm font-medium text-muted-foreground mb-1">درهم</span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through mr-2 mb-1">
              {product.oldPrice} درهم
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full rounded-xl" size="lg">
          <Link href={`/products/${product.slug}`}>عرض المنتج والتفاصيل</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
