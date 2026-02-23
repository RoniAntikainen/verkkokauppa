import { getOrCreateSid } from "@/lib/sid";

export type CartItem = {
  productId: number;
  name: string;
  price: number;
  amount: number;
  unit?: string | null;
  category_name?: string | null;
};

export type CartState = { items: CartItem[] };

async function post<T>(url: string, body: any) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as T;
}

const sid = () => getOrCreateSid();

export const CartAPI = {
  get: () => post<CartState>("/api/cart/get", { session: sid() }),
  setAmount: (productId: number, amount: number) =>
    post("/api/cart/update", { session: sid(), productId, amount }),
  remove: (productId: number) =>
    post("/api/cart/remove", { session: sid(), productId }),
  order: (name: string, email: string, phone: string) =>
    post<{ orderId: number }>("/api/order/create", { session: sid(), name, email, phone }),
  newSession: () => {
    sessionStorage.removeItem("tm_sid");
    return sid();
  },
};
