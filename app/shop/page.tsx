"use client";

import { useEffect, useMemo, useState } from "react";
import { getOrCreateSid } from "@/lib/sid";
import "./shop.css";

type Product = {
  id: number;
  name?: string;
  description?: string;
  prize?: number | string;
  price?: number | string;
  unit?: string;
  category_name?: string | null;
};

const norm = (s: string) => s.trim().toLowerCase();

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>("__ALL__");

  async function addToCart(productId: number) {
    const session = getOrCreateSid();
    await fetch("/api/cart/add", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ session, productId }),
    });
  }

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as Product[];
        setProducts(data);
      } catch (e: any) {
        setError(e?.message ?? "Virhe haussa");
      }
    })();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      const c = (p.category_name ?? "Muut").trim();
      if (c) set.add(c);
    }
    return ["__ALL__", ...Array.from(set).sort((a, b) => a.localeCompare(b, "fi"))];
  }, [products]);

  const filtered = useMemo(() => {
    const qq = norm(q);
    return products.filter((p) => {
      const c = (p.category_name ?? "Muut").trim();
      if (category !== "__ALL__" && c !== category) return false;

      if (!qq) return true;
      const hay = norm(
        `${p.name ?? ""} ${p.description ?? ""} ${p.unit ?? ""} ${c}`
      );
      return hay.includes(qq);
    });
  }, [products, q, category]);

  const grouped = useMemo(() => {
    const map = new Map<string, Product[]>();
    for (const p of filtered) {
      const c = (p.category_name ?? "Muut").trim() || "Muut";
      if (!map.has(c)) map.set(c, []);
      map.get(c)!.push(p);
    }

    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b, "fi"));
  }, [filtered]);

  if (error) {
    return (
      <main className="container shop">
        <header className="shop__header">
          <h1 className="shop__title">Kauppa</h1>
          <p className="shop__meta">Tuotteiden haku epäonnistui: {error}</p>
        </header>
      </main>
    );
  }

  return (
    <main className="container shop">
      <header className="shop__header">
        <div className="shop__headerTop">
          <h1 className="shop__title">Kauppa</h1>
          <p className="shop__meta">{filtered.length} / {products.length} tuotetta</p>
        </div>

        <div className="shop__controls" role="search">
          <label className="shop__search">
            <span className="srOnly">Hae tuotteita</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Hae tuotteita..."
              className="shop__input"
              inputMode="search"
            />
          </label>

          <label className="shop__selectWrap">
            <span className="srOnly">Kategoria</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="shop__select"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "__ALL__" ? "Kaikki kategoriat" : c}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      {grouped.map(([cat, items]) => (
        <section key={cat} className="shop__group" aria-label={`Kategoria: ${cat}`}>
          <div className="shop__groupHeader">
            <h2 className="shop__groupTitle">{cat}</h2>
            <p className="shop__groupMeta">{items.length} tuotetta</p>
          </div>

          <div className="productGrid">
            {items.map((p) => {
              const priceRaw = p.prize ?? p.price ?? "";
              const price = priceRaw === "" ? "" : Number(priceRaw).toFixed(2);

              return (
                <article key={p.id} className="productCard">
                  <div className="productCard__category">
                    <span>{cat}</span>
                  </div>

                  <h3 className="productCard__title">
                    {p.name ?? `Tuote #${p.id}`}
                  </h3>

                  {p.description && (
                    <p className="productCard__desc">{p.description}</p>
                  )}

                  <div className="productCard__bottom">
                    <div className="productCard__price">
                      {price !== "" ? `${price} €` : ""}
                      {p.unit ? (
                        <span className="productCard__unit"> / {p.unit}</span>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      className="productCard__cta"
                      onClick={() => addToCart(p.id)}
                    >
                      Lisää ostoskoriin
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
