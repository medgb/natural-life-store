import { MOCK_PRODUCTS, MOCK_SETTINGS } from "./mock-data";
import { OrderLead, Product, Settings } from "./types";
import { supabase, hasSupabaseConfig } from "./supabase";

// ==========================================
// DATABASE ABSTRACTION LAYER
// ==========================================
// This file acts as an abstraction over your database.
// It will automatically use Supabase if NEXT_PUBLIC_SUPABASE_URL is provided in .env,
// otherwise it safely falls back to the mock data.

const MOCK_ORDERS: OrderLead[] = [];

export async function getSettings(): Promise<Settings> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from('settings').select('*').single();
    if (!error && data) return data as Settings;
  }
  return Promise.resolve(MOCK_SETTINGS);
}

export async function getProducts(): Promise<Product[]> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from('products').select('*').eq('isActive', true);
    if (!error && data) return data as Product[];
  }
  return Promise.resolve(MOCK_PRODUCTS.filter(p => p.isActive));
}

export async function getMainProduct(): Promise<Product | null> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from('products').select('*').eq('isMainProduct', true).single();
    if (!error && data) return data as Product;
  }
  const product = MOCK_PRODUCTS.find(p => p.isMainProduct && p.isActive);
  return Promise.resolve(product || null);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from('products').select('*').eq('slug', slug).single();
    if (!error && data) return data as Product;
  }
  const product = MOCK_PRODUCTS.find(p => p.slug === slug && p.isActive);
  return Promise.resolve(product || null);
}

export async function createOrder(orderData: Omit<OrderLead, "id" | "createdAt" | "status">): Promise<OrderLead> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from('orders').insert([{
      ...orderData,
      status: 'جديد'
    }]).select().single();
    
    if (!error && data) return data as OrderLead;
    console.error("Supabase insert error:", error);
  }
  
  // Fallback to mock behavior
  const newOrder: OrderLead = {
    ...orderData,
    id: `ord-${Date.now()}`,
    status: "جديد",
    createdAt: new Date(),
  };
  
  MOCK_ORDERS.push(newOrder);
  console.log("New order saved to Mock DB:", newOrder);
  
  return Promise.resolve(newOrder);
}

export async function getOrders(): Promise<OrderLead[]> {
  if (hasSupabaseConfig && supabase) {
    const { data, error } = await supabase.from('orders').select('*').order('createdAt', { ascending: false });
    if (!error && data) return data as OrderLead[];
  }
  return Promise.resolve([...MOCK_ORDERS].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
}

export async function updateOrderStatus(id: string, status: OrderLead['status']): Promise<void> {
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (!error) return Promise.resolve();
  }
  
  const order = MOCK_ORDERS.find(o => o.id === id);
  if (order) {
    order.status = status;
  }
  return Promise.resolve();
}
