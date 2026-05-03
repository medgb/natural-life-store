import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OrderForm } from "@/components/forms/OrderForm";
import { TrustSection } from "@/components/sections/TrustSection";
import { getProductBySlug, getProducts, getSettings } from "@/lib/db";
import { Metadata, ResolvingMetadata } from "next";
import { CheckCircle2, ShieldAlert, ListIcon, Beaker } from "lucide-react";

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    return { title: "المنتج غير موجود" };
  }

  return {
    title: `${product.name} | NaturelLife`,
    description: product.shortDescription,
    openGraph: {
      images: [product.imageUrl],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);
  
  if (!product) {
    notFound();
  }

  const products = await getProducts();
  const settings = await getSettings();

  return (
    <>
      <Header />
      
      <main className="flex-grow pb-24">
        {/* Product Hero */}
        <section className="bg-white border-b pt-12 pb-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Image Gallery Placeholder */}
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col">
                <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4">{product.name}</h1>
                <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                  {product.shortDescription}
                </p>
                
                <div className="flex items-end gap-3 mb-8 pb-8 border-b">
                  <span className="text-5xl font-black text-primary">{product.price}</span>
                  <span className="text-xl font-medium text-muted-foreground mb-1">درهم</span>
                  {product.oldPrice && (
                    <span className="text-lg text-muted-foreground line-through mr-4 mb-2">
                      {product.oldPrice} درهم
                    </span>
                  )}
                </div>

                {/* Details list */}
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4">
                    <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary h-fit">
                      <ListIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">تفاصيل المنتج</h3>
                      <p className="text-muted-foreground leading-relaxed">{product.fullDescription}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary h-fit">
                      <Beaker className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">المكونات وتطريقة الاستعمال</h3>
                      <p className="text-muted-foreground leading-relaxed"><span className="font-semibold">المكونات:</span> {product.ingredients}</p>
                      <p className="text-muted-foreground leading-relaxed mt-2"><span className="font-semibold">الاستعمال:</span> {product.howToUse}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 bg-orange-50 border border-orange-200 p-4 rounded-xl">
                    <div className="mt-1 text-orange-500 h-fit">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1 text-orange-800">تحذيرات هامة</h3>
                      <p className="text-orange-700/80 leading-relaxed text-sm">{product.warnings}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        <TrustSection />

        {/* Order Form Section */}
        <section className="py-24 bg-gradient-to-b from-white to-primary/5" id="order">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">اطلب {product.name} الآن</h2>
              <p className="text-lg text-muted-foreground">
                يرجى ملء الاستمارة أدناه وسنتواصل معك في أقرب وقت لتأكيد طلبك.
              </p>
            </div>
            
            <OrderForm products={products} settings={settings} preselectedProductId={product.id} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
