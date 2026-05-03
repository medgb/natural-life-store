import { Product, Settings } from "./types";

export const MOCK_SETTINGS: Settings = {
  brandName: "NaturelLife",
  whatsappNumber: "+212600000000", // Configure WhatsApp number here
  ribBankName: "البنك الشعبي", // Bank Name
  ribAccountHolder: "NaturelLife SARL", // Account Holder
  ribNumber: "190 780 21111 22222 33333 44", // RIB Number
  heroTitle: "ادعم نمط حياتك الصحي بخطوات بسيطة",
  heroSubtitle: "مكملات غذائية بمكونات مختارة بعناية لتساعدك على تنظيم روتينك اليومي بكل نشاط وحيوية.",
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "فيتامين سي كومبلكس",
    slug: "vitamin-c-complex",
    shortDescription: "مزيج متكامل من فيتامين سي لدعم مناعتك اليومية ونشاطك.",
    fullDescription: "صُمم هذا المكمل الغذائي خصيصاً ليرافقك في يومك المليء بالتحديات. يحتوي على تركيبة متوازنة من فيتامين سي المستخلص من مصادر طبيعية لدعم نشاطك وحيويتك وتقليل الشعور بالإرهاق.",
    price: 199,
    oldPrice: 250,
    imageUrl: "https://placehold.co/800x600/10b981/ffffff?text=Vitamin+C+Complex",
    ingredients: "مستخلص الحمضيات الطبيعية، حمض الأسكوربيك، زنك، خلاصة ثمر الورد.",
    howToUse: "تناول كبسولة واحدة يومياً صباحاً مع كأس كبير من الماء.",
    warnings: "يُستعمل حسب التعليمات. استشر مختصاً إذا كنت حاملاً، مرضعاً، أو لديك حالة صحية خاصة. لا تتجاوز الجرعة الموصى بها.",
    isMainProduct: true,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-2",
    name: "مغنيسيوم بلس",
    slug: "magnesium-plus",
    shortDescription: "يساعدك على الاسترخاء بعد يوم طويل وتحسين جودة نومك.",
    fullDescription: "المغنيسيوم عنصر أساسي لجسمك. تركيبتنا تساعد على تقليل التوتر العضلي وتدعم الاسترخاء العام، مما يجعله خياراً ممتازاً قبل النوم.",
    price: 149,
    imageUrl: "https://placehold.co/800x600/3b82f6/ffffff?text=Magnesium+Plus",
    ingredients: "مغنيسيوم بيسجليسينات، فيتامين ب6 لتحسين الامتصاص.",
    howToUse: "كبسولة واحدة مساءً قبل النوم بساعة.",
    warnings: "يُستعمل حسب التعليمات. استشر مختصاً إذا كنت حاملاً، مرضعاً، أو لديك حالة صحية خاصة.",
    isMainProduct: false,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-3",
    name: "أوميغا 3 النقي",
    slug: "omega-3-pure",
    shortDescription: "زيت سمك عالي الجودة لدعم صحة القلب والنشاط الذهني.",
    fullDescription: "احصل على حصتك اليومية من الأحماض الدهنية الأساسية مع أوميغا 3 النقي. منتج مُصفّى بعناية لضمان أعلى جودة وخالٍ من المعادن الثقيلة.",
    price: 249,
    oldPrice: 299,
    imageUrl: "https://placehold.co/800x600/f59e0b/ffffff?text=Omega+3+Pure",
    ingredients: "زيت سمك (غني بـ EPA و DHA)، فيتامين هـ.",
    howToUse: "تناول كبسولتين يومياً مع وجبة الطعام الرئيسية.",
    warnings: "يُستعمل حسب التعليمات. استشر مختصاً إذا كنت حاملاً، مرضعاً، أو لديك حالة صحية خاصة.",
    isMainProduct: false,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
