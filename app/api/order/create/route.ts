import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: Request) {
  const { session, name, email, phone } = await req.json();

  try {
    const [res]: any = await pool.query(
      "INSERT INTO orders (session, name, email, phone) VALUES (?,?,?,?)",
      [session, name, email, phone]
    );

    const orderId = res.insertId;

    await pool.query(
      "UPDATE cart SET order_id=? WHERE session=? AND order_id=0",
      [orderId, session]
    );

    return NextResponse.json({ orderId });
  } catch (e: any) {
    // tärkein: näytä tarkka MySQL error
    return NextResponse.json(
      { error: String(e?.message ?? e) },
      { status: 500 }
    );
  }
}
