import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-16 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">شروط الاستخدام</h1>
        <div className="prose prose-slate max-w-none text-muted-foreground space-y-4">
          <p>
            مرحباً بك في موقع <strong>NaturelLife</strong>. باستخدامك لهذا الموقع، فإنك توافق على الالتزام بالشروط والأحكام التالية.
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. استخدام الموقع</h2>
          <p>
            هذا الموقع مخصص لعرض وبيع المكملات الغذائية. يجب استخدام الموقع بطريقة قانونية ومسؤولة. لا يُسمح باستخدام الموقع لأي غرض غير قانوني أو ضار.
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. المنتجات والمعلومات</h2>
          <p>
            المعلومات المقدمة على هذا الموقع مخصصة للأغراض العامة فقط ولا تغني عن الاستشارة الطبية. يجب قراءة التعليمات والتحذيرات المرفقة مع كل منتج بعناية قبل الاستخدام.
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. الطلبات والدفع</h2>
          <p>
            نوفر خيار الدفع عند الاستلام لتسهيل عملية الشراء. بمجرد تقديم طلبك، سنقوم بالتواصل معك لتأكيده. يحق لنا إلغاء أي طلب في حال عدم القدرة على التأكيد أو عدم توفر المنتج.
          </p>
          <p className="mt-8 text-sm text-center bg-muted p-4 rounded-xl">
            هذه الصفحة هي نموذج تجريبي لشروط الاستخدام.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
