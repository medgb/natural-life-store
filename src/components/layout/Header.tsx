"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <span className="font-bold text-xl tracking-tight text-primary">NaturelLife</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/#products" className="hover:text-primary transition-colors">المنتجات</Link>
          <Link href="/#how-it-works" className="hover:text-primary transition-colors">كيفية الطلب</Link>
          <Link href="/#faq" className="hover:text-primary transition-colors">الأسئلة الشائعة</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild variant="default" size="sm" className="hidden md:inline-flex rounded-full">
            <Link href="/#order">اطلب الآن</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
