import { NextResponse } from "next/server"; // Next.js JSON-vastauksen luonti
import { pool } from "@/lib/db"; // Tietokantayhteyspooli

export async function GET() { // GET-pyyntöä käsittelevä API-reitti
  const [rows] = await pool.query(`-- Suorittaa SQL-kyselyn tietokannassa ja hakee tulosrivit
    SELECT                         -- Aloittaa SELECT-kyselyn
      p.*,                         -- Valitsee kaikki products-taulun sarakkeet
      c.name AS category_name      -- Valitsee kategorian nimen alias-nimellä
    FROM products p                -- Määrittää products-taulun ja aliaksen
    LEFT JOIN categories c         -- Liittää categories-taulun tuotteisiin
      ON c.id = p.category_id      -- Yhdistää taulut category_id:n perusteella
    ORDER BY p.id ASC              -- Järjestää tulokset ID:n mukaan nousevasti
  `);                              // Päättää SQL-kyselyn suorituksen

  return NextResponse.json(rows);  // Palauttaa tulokset JSON-vastauksena
}
