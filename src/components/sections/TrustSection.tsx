import { ShieldCheck, Truck, HeadphonesIcon, Lock } from "lucide-react";

export function TrustSection() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "تأكيد الطلب قبل الإرسال",
    },
    {
      icon: <Truck className="w-6 h-6 text-primary" />,
      title: "دفع عند الاستلام متوفر",
    },
    {
      icon: <HeadphonesIcon className="w-6 h-6 text-primary" />,
      title: "تواصل مباشر عبر واتساب",
    },
    {
      icon: <Lock className="w-6 h-6 text-primary" />,
      title: "معلوماتك تبقى سرية",
    },
  ];

  return (
    <div className="bg-primary/5 border-y py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-full shadow-sm border">
                {feature.icon}
              </div>
              <span className="font-semibold text-sm md:text-base text-foreground">
                {feature.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
