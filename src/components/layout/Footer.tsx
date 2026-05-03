import Link from "next/link";
import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t py-12 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight text-primary">NaturelLife</span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-sm text-center md:text-right">
            مكملات غذائية مختارة بعناية لدعم نمط حياتك الصحي بكل أمان وجودة.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/privacy" className="hover:text-primary transition-colors">سياسة الخصوصية</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">شروط الاستخدام</Link>
          <Link href="/admin" className="hover:text-primary transition-colors">لوحة التحكم</Link>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} NaturelLife. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
