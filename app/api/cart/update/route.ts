import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { activeCartId } from "@/lib/cart-db";

export async function POST(req: Request) {
  const { session, productId, amount } = await req.json();
  const cartId = await activeCartId(session);

  if (amount <= 0) {
    await pool.query("DELETE FROM cart_item WHERE cart_id=? AND product_id=?", [
      cartId,
      productId,
    ]);
    return NextResponse.json({ ok: true });
  }

  const [rows]: any = await pool.query(
    "SELECT 1 FROM cart_item WHERE cart_id=? AND product_id=? LIMIT 1",
    [cartId, productId]
  );

  if (rows.length) {
    await pool.query(
      "UPDATE cart_item SET amount=? WHERE cart_id=? AND product_id=?",
      [amount, cartId, productId]
    );
  } else {
    await pool.query(
      "INSERT INTO cart_item (cart_id, product_id, amount) VALUES (?,?,?)",
      [cartId, productId, amount]
    );
  }

  return NextResponse.json({ ok: true });
}
