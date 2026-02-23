import { pool } from "@/lib/db";

export async function activeCartId(session: string) {
  const [rows]: any = await pool.query(
    "SELECT id FROM cart WHERE session=? AND order_id=0 LIMIT 1",
    [session]
  );

  if (rows.length) return rows[0].id;

  const [res]: any = await pool.query(
    "INSERT INTO cart (session, order_id) VALUES (?,0)",
    [session]
  );

  return res.insertId;
}
