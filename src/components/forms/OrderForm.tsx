"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Product, Settings } from "@/lib/types";
import { createOrder } from "@/lib/db";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent } from "../ui/card";
import { CheckCircle2, MessageCircle, Wallet, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

const phoneRegex = /^(?:(?:\+|00)212|0)[5-7]\d{8}$/;

const orderSchema = z.object({
  firstName: z.string().min(2, "الاسم الشخصي مطلوب"),
  lastName: z.string().min(2, "الاسم العائلي مطلوب"),
  whatsappPhone: z.string().regex(phoneRegex, "رقم هاتف غير صحيح. يرجى إدخال رقم مغربي صحيح (مثال: 0600000000)"),
  productId: z.string().min(1, "يرجى اختيار المنتج"),
  quantity: z.number().min(1).max(10),
  paymentMethod: z.enum(["cod", "rib"]),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export function OrderForm({ products, settings, preselectedProductId }: { products: Product[], settings: Settings, preselectedProductId?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      whatsappPhone: "",
      productId: preselectedProductId || (products.length > 0 ? products[0].id : ""),
      quantity: 1,
      paymentMethod: "cod",
    },
  });

  const selectedProductId = form.watch("productId");
  const selectedProduct = products.find(p => p.id === selectedProductId);
  const paymentMethod = form.watch("paymentMethod");

  const onSubmit = async (data: OrderFormValues) => {
    setIsSubmitting(true);
    try {
      const productName = products.find(p => p.id === data.productId)?.name || "";
      await createOrder({
        firstName: data.firstName,
        lastName: data.lastName,
        whatsappPhone: data.whatsappPhone,
        productId: data.productId,
        productName,
        quantity: data.quantity,
        paymentMethod: data.paymentMethod,
      });

      // Send email notification via API
      try {
        await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            productName,
          }),
        });
      } catch (err) {
        console.error("Notification error:", err);
      }

      // Track Lead event with Meta Pixel
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("track", "Lead", {
          content_name: productName,
          value: (selectedProduct?.price || 0) * data.quantity,
          currency: "MAD",
        });
      }

      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsappRedirect = () => {
    const text = `مرحبا، قمت بإرسال طلب عبر الموقع (المنتج: ${selectedProduct?.name}) وأريد تأكيد الطلب.`;
    const url = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  if (isSuccess) {
    return (
      <Card className="border-primary/20 bg-primary/5 p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-4">تم إرسال طلبك بنجاح!</h3>
        <p className="text-muted-foreground mb-8 text-lg">
          سنتواصل معك قريباً عبر واتساب لتأكيد الطلب وتفاصيل الشحن.
        </p>
        <Button onClick={handleWhatsappRedirect} variant="whatsapp" size="lg" className="w-full sm:w-auto text-lg flex items-center gap-2 mx-auto">
          <MessageCircle className="w-5 h-5" />
          تواصل معنا لتسريع التأكيد
        </Button>
      </Card>
    );
  }

  return (
    <Card className="shadow-2xl border-border/50 overflow-hidden" id="order">
      <div className="bg-muted p-6 border-b">
        <h3 className="text-2xl font-bold">معلومات الطلب</h3>
        <p className="text-muted-foreground mt-1">املأ الاستمارة وسنقوم بالتواصل معك لتأكيد طلبك.</p>
      </div>
      <CardContent className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="firstName">الاسم الشخصي</Label>
              <Input id="firstName" {...form.register("firstName")} className={cn(form.formState.errors.firstName && "border-destructive")} />
              {form.formState.errors.firstName && <p className="text-xs text-destructive">{form.formState.errors.firstName.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">الاسم العائلي</Label>
              <Input id="lastName" {...form.register("lastName")} className={cn(form.formState.errors.lastName && "border-destructive")} />
              {form.formState.errors.lastName && <p className="text-xs text-destructive">{form.formState.errors.lastName.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="whatsappPhone">رقم الواتساب</Label>
            <Input id="whatsappPhone" placeholder="مثال: 0600000000" {...form.register("whatsappPhone")} className={cn(form.formState.errors.whatsappPhone && "border-destructive")} dir="ltr" />
            {form.formState.errors.whatsappPhone && <p className="text-xs text-destructive">{form.formState.errors.whatsappPhone.message}</p>}
          </div>

          {!preselectedProductId && (
            <div className="space-y-2">
              <Label htmlFor="productId">اختر المنتج</Label>
              <select 
                id="productId" 
                {...form.register("productId")} 
                className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} - {p.price} درهم</option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="quantity">الكمية</Label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="1" 
                max="10" 
                className="flex-grow accent-primary" 
                {...form.register("quantity", { valueAsNumber: true })}
              />
              <span className="font-bold text-lg w-8 text-center">{form.watch("quantity")}</span>
            </div>
          </div>

          <div className="space-y-3">
            <Label>طريقة الدفع</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                className={cn(
                  "border-2 rounded-xl p-4 cursor-pointer transition-all flex items-center gap-3",
                  paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                )}
                onClick={() => form.setValue("paymentMethod", "cod")}
              >
                <div className={cn("p-2 rounded-full", paymentMethod === "cod" ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-foreground">الدفع عند الاستلام</p>
                  <p className="text-xs text-muted-foreground mt-0.5">ادفع نقداً عند استلام طلبك</p>
                </div>
              </div>
              <div 
                className={cn(
                  "border-2 rounded-xl p-4 cursor-pointer transition-all flex items-center gap-3",
                  paymentMethod === "rib" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                )}
                onClick={() => form.setValue("paymentMethod", "rib")}
              >
                <div className={cn("p-2 rounded-full", paymentMethod === "rib" ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-foreground">تحويل بنكي</p>
                  <p className="text-xs text-muted-foreground mt-0.5">أرسل المبلغ عبر حسابنا البنكي</p>
                </div>
              </div>
            </div>
          </div>

          {paymentMethod === "rib" && (
            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5 mt-4 space-y-3 animate-in slide-in-from-top-2">
              <h4 className="font-bold text-blue-900 flex items-center gap-2">
                <Landmark className="w-4 h-4" /> معلومات الحساب البنكي
              </h4>
              <div className="text-sm text-blue-800 space-y-2">
                <p><span className="font-semibold text-blue-900">البنك:</span> {settings.ribBankName}</p>
                <p><span className="font-semibold text-blue-900">صاحب الحساب:</span> {settings.ribAccountHolder}</p>
                <p><span className="font-semibold text-blue-900">رقم RIB:</span> <span dir="ltr" className="inline-block font-mono bg-white px-2 py-1 rounded border">{settings.ribNumber}</span></p>
              </div>
              <p className="text-xs text-blue-600 mt-2 bg-blue-100/50 p-2 rounded">
                ملاحظة: يمكنك إرسال وصل التحويل عبر واتساب بعد إتمام الطلب لتسريع العملية.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-border/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-medium text-muted-foreground">المجموع الإجمالي:</span>
              <span className="text-3xl font-black text-primary">
                {((selectedProduct?.price || 0) * form.watch("quantity")).toFixed(2)} درهم
              </span>
            </div>
            <Button type="submit" size="lg" className="w-full text-lg h-14 rounded-xl" disabled={isSubmitting}>
              {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب الآن"}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
              معلوماتك تبقى سرية وآمنة <CheckCircle2 className="w-3 h-3 inline" />
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
