import Link from "next/link";
import { Settings, Product } from "@/lib/types";
import { Button } from "../ui/button";
import { CheckCircle2, ShoppingCart, MessageCircle } from "lucide-react";

export function Hero({ settings, mainProduct }: { settings: Settings, mainProduct: Product | null }) {
  return (
    <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden bg-gradient-to-b from-primary/5 to-white">
      {/* Decorative background blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col gap-6 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full w-fit mx-auto lg:mx-0">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              منتجات طبيعية 100%
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-[1.2]">
              {settings.heroTitle}
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              {settings.heroSubtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 mx-auto lg:mx-0">
              <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-lg rounded-xl shadow-xl shadow-primary/20">
                <Link href="#order">
                  <ShoppingCart className="w-5 h-5 ml-2" />
                  اطلب الآن عبر الموقع
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-lg rounded-xl border-2">
                <Link href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`} target="_blank">
                  <MessageCircle className="w-5 h-5 ml-2 text-[#25D366]" />
                  تواصل عبر واتساب
                </Link>
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 mt-6 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> الدفع عند الاستلام</div>
              <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> توصيل سريع</div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-full">
            {mainProduct && (
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/10 border border-white/50 bg-white/50 backdrop-blur-sm p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={mainProduct.imageUrl} 
                  alt={mainProduct.name} 
                  className="w-full h-auto aspect-[4/3] object-cover rounded-xl"
                />
                <div className="absolute bottom-8 right-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-foreground">{mainProduct.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">{mainProduct.shortDescription}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground line-through">{mainProduct.oldPrice} درهم</p>
                    <p className="font-black text-primary text-xl">{mainProduct.price} درهم</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
