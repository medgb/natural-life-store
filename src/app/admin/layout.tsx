import Link from "next/link";
import { Leaf, LogOut, LayoutDashboard, ShoppingBag, Settings as SettingsIcon } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
      {/* Admin Header */}
      <header className="bg-slate-900 text-slate-50 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2 group">
            <div className="bg-slate-800 p-2 rounded-lg">
              <Leaf className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">NaturelLife Admin</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/admin" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <LayoutDashboard className="w-4 h-4" /> الطلبات
            </Link>
            <Link href="/admin" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <ShoppingBag className="w-4 h-4" /> المنتجات
            </Link>
            <Link href="/admin" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <SettingsIcon className="w-4 h-4" /> الإعدادات
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-slate-300 hover:text-white flex items-center gap-2">
              <LogOut className="w-4 h-4" /> خروج
            </Link>
          </div>
        </div>
      </header>

      {/* Admin Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
