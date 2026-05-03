import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-16 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">سياسة الخصوصية</h1>
        <div className="prose prose-slate max-w-none text-muted-foreground space-y-4">
          <p>
            نحن في <strong>NaturelLife</strong> نقدر خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيف نقوم بجمع واستخدام وحماية المعلومات التي تقدمها لنا.
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. المعلومات التي نجمعها</h2>
          <p>
            نقوم بجمع المعلومات التي تقدمها لنا مباشرة عند تعبئة استمارة الطلب، وتشمل:
            <br />- الاسم الشخصي والعائلي
            <br />- رقم الهاتف (واتساب)
            <br />- تفاصيل الطلب والعنوان
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. كيف نستخدم معلوماتك</h2>
          <p>
            نستخدم هذه المعلومات فقط من أجل:
            <br />- معالجة طلبك وتأكيده
            <br />- توصيل المنتج إليك
            <br />- التواصل معك بشأن طلبك عبر واتساب أو الهاتف
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. حماية البيانات</h2>
          <p>
            نحن نتخذ كافة الإجراءات الأمنية المناسبة لحماية بياناتك من الوصول غير المصرح به، ولا نقوم ببيع أو مشاركة بياناتك مع أي طرف ثالث لأغراض تسويقية.
          </p>
          <p className="mt-8 text-sm text-center bg-muted p-4 rounded-xl">
            هذه الصفحة هي نموذج تجريبي لسياسة الخصوصية.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
