export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  galleryImages?: string[];
  ingredients: string;
  howToUse: string;
  warnings: string;
  isMainProduct: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderLead {
  id: string;
  firstName: string;
  lastName: string;
  whatsappPhone: string;
  productId: string;
  productName: string;
  quantity: number;
  paymentMethod: "cod" | "rib";
  status: "جديد" | "تم التواصل" | "مؤكد" | "ملغي";
  notes?: string;
  createdAt: Date;
}

export interface Settings {
  brandName: string;
  logoUrl?: string;
  whatsappNumber: string;
  ribBankName: string;
  ribAccountHolder: string;
  ribNumber: string;
  heroTitle: string;
  heroSubtitle: string;
}
