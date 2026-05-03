import { Card, CardContent } from "../ui/card";
import { MousePointerClick, FileText, PhoneCall, Truck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <MousePointerClick className="w-8 h-8 text-primary" />,
      title: "اختر المنتج",
      description: "تصفح منتجاتنا واختر ما يناسب نمط حياتك الصحي.",
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "املأ معلومات الطلب",
      description: "أدخل معلوماتك الأساسية في استمارة الطلب بكل سهولة وأمان.",
    },
    {
      icon: <PhoneCall className="w-8 h-8 text-primary" />,
      title: "نؤكد معك عبر واتساب",
      description: "سيتواصل معك فريقنا في أقرب وقت لتأكيد الطلب وتفاصيل التوصيل.",
    },
    {
      icon: <Truck className="w-8 h-8 text-primary" />,
      title: "توصلك الطلبية",
      description: "استلم طلبك عند باب منزلك وادفع عند الاستلام.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-muted/50 border-y">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">كيفية الطلب</h2>
          <p className="text-lg text-muted-foreground">
            خطوات بسيطة وسريعة للحصول على منتجاتك المفضلة بدون تعقيدات.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-border z-0"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 text-center">
              <div className="w-24 h-24 mx-auto bg-white rounded-2xl shadow-lg border border-primary/10 flex items-center justify-center mb-6 relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-white font-bold rounded-full flex items-center justify-center shadow-md">
                  {index + 1}
                </div>
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
