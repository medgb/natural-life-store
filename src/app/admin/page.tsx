import { getOrders, getProducts } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

export default async function AdminDashboard() {
  const orders = await getOrders();
  const products = await getProducts();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">لوحة التحكم</h1>
        <p className="text-slate-500">نظرة عامة على الطلبات والمنتجات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">إجمالي الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-black text-emerald-600">{orders.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">المنتجات النشطة</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-black text-blue-600">{products.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>أحدث الطلبات (Leads)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="text-xs text-slate-500 bg-slate-50 uppercase border-b">
                <tr>
                  <th className="px-6 py-4 rounded-tr-xl">رقم الطلب</th>
                  <th className="px-6 py-4">الاسم</th>
                  <th className="px-6 py-4">الهاتف (واتساب)</th>
                  <th className="px-6 py-4">المنتج</th>
                  <th className="px-6 py-4">الكمية</th>
                  <th className="px-6 py-4">الدفع</th>
                  <th className="px-6 py-4">الحالة</th>
                  <th className="px-6 py-4 rounded-tl-xl">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-slate-500">لا توجد طلبات حتى الآن.</td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-500 text-xs">{order.id}</td>
                      <td className="px-6 py-4 font-medium text-slate-900">{order.firstName} {order.lastName}</td>
                      <td className="px-6 py-4 font-mono text-emerald-600" dir="ltr">{order.whatsappPhone}</td>
                      <td className="px-6 py-4">{order.productName}</td>
                      <td className="px-6 py-4">{order.quantity}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${order.paymentMethod === 'cod' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                          {order.paymentMethod === 'cod' ? 'عند الاستلام' : 'تحويل بنكي'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded text-xs font-bold bg-slate-100 text-slate-700">
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500" dir="ltr">
                        {format(order.createdAt, "yyyy-MM-dd HH:mm")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
