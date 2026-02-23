import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: Request) {
  const { session } = await req.json();

  const [carts]: any = await pool.query(
    "SELECT id FROM cart WHERE session=? AND order_id=0 LIMIT 1",
    [session]
  );

  if (!carts.length) return NextResponse.json({ items: [] });

  const cartId = carts[0].id;

  const [rows]: any = await pool.query(
    `
    SELECT
      p.*,
      c.name AS category_name,
      ci.amount,
      p.id AS productId
    FROM cart_item ci
    JOIN products p ON p.id = ci.product_id
    LEFT JOIN categories c ON c.id = p.category_id
    WHERE ci.cart_id=?
    ORDER BY p.id ASC
    `,
    [cartId]
  );

  const items = rows.map((r: any) => ({
    productId: r.productId,
    name: r.name,
    unit: r.unit ?? null,
    category_name: r.category_name ?? null,
    amount: Number(r.amount ?? 0),
    price: Number(r.price ?? r.prize ?? 0),
  }));

  return NextResponse.json({ items });
}
