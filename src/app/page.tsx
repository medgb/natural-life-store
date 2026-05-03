import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQ } from "@/components/sections/FAQ";
import { TrustSection } from "@/components/sections/TrustSection";
import { ProductGrid } from "@/components/product/ProductGrid";
import { OrderForm } from "@/components/forms/OrderForm";
import { getProducts, getSettings, getMainProduct } from "@/lib/db";

export default async function Home() {
  const products = await getProducts();
  const settings = await getSettings();
  const mainProduct = await getMainProduct();

  return (
    <>
      <Header />
      <Hero settings={settings} mainProduct={mainProduct} />
      <TrustSection />
      <HowItWorks />
      <ProductGrid products={products} />
      
      <section className="py-24 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">اطلب الآن</h2>
            <p className="text-lg text-muted-foreground">
              لا تفوت الفرصة، اطلب الآن واستفد من الدفع عند الاستلام.
            </p>
          </div>
          <OrderForm products={products} settings={settings} />
        </div>
      </section>

      <FAQ />
      <Footer />
    </>
  );
}
