import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { activeCartId } from "@/lib/cart-db";

export async function POST(req: Request) {
  const { session, productId } = await req.json();
  const cartId = await activeCartId(session);

  await pool.query("DELETE FROM cart_item WHERE cart_id=? AND product_id=?", [
    cartId,
    productId,
  ]);

  return NextResponse.json({ ok: true });
}
