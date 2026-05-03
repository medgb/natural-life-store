export function FAQ() {
  const faqs = [
    {
      q: "كيف يتم تأكيد الطلب؟",
      a: "بعد إرسال طلبك عبر الموقع، سيقوم فريقنا بالتواصل معك عبر واتساب لتأكيد معلوماتك وتحديد موعد التوصيل المناسب لك."
    },
    {
      q: "هل الدفع عند الاستلام متوفر؟",
      a: "نعم، نوفر خدمة الدفع عند الاستلام كخيار أساسي لراحتك. يمكنك الدفع نقداً لمندوب التوصيل عند استلام طلبك."
    },
    {
      q: "متى سيتم التواصل معي؟",
      a: "نحرص على سرعة الخدمة، وعادة ما يتم التواصل معك في غضون 24 ساعة من تسجيل طلبك خلال أوقات العمل."
    },
    {
      q: "هل يمكنني اختيار أكثر من منتج؟",
      a: "بالتأكيد! يمكنك اختيار المنتج الذي تريده وتحديد الكمية المطلوبة في استمارة الطلب. إذا أردت منتجات مختلفة، يمكنك إبلاغ ممثل خدمة العملاء عبر واتساب."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">الأسئلة الشائعة</h2>
          <p className="text-lg text-muted-foreground">
            إجابات سريعة على أهم استفساراتكم.
          </p>
        </div>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-muted/30 border rounded-2xl p-6 hover:bg-muted/50 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-foreground">{faq.q}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
