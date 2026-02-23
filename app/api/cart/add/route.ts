import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { activeCartId } from "@/lib/cart-db";

export async function POST(req: Request) {
  const { session, productId } = await req.json();
  const cartId = await activeCartId(session);

  const [rows]: any = await pool.query(
    "SELECT amount FROM cart_item WHERE cart_id=? AND product_id=? LIMIT 1",
    [cartId, productId]
  );

  if (rows.length) {
    await pool.query(
      "UPDATE cart_item SET amount = amount + 1 WHERE cart_id=? AND product_id=?",
      [cartId, productId]
    );
  } else {
    await pool.query(
      "INSERT INTO cart_item (cart_id, product_id, amount) VALUES (?,?,1)",
      [cartId, productId]
    );
  }

  return NextResponse.json({ ok: true });
}
