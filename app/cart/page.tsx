"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CartAPI, type CartState } from "@/lib/cart";
import "./cart.css";

const eur = (n: number) =>
  new Intl.NumberFormat("fi-FI", { style: "currency", currency: "EUR" }).format(n);

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<CartState>({ items: [] });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const load = async () => setCart(await CartAPI.get());

  useEffect(() => {
    load().catch((e) => setErr(e.message ?? "Virhe"));
  }, []);

  const total = useMemo(
    () => cart.items.reduce((s, i) => s + i.price * i.amount, 0),
    [cart.items]
  );

  const mutate = async (fn: () => Promise<any>) => {
    setBusy(true);
    setErr(null);
    try {
      await fn();
      await load();
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
    } finally {
      setBusy(false);
    }
  };

  if (orderId) {
    return (
      <main className="cart__success">
        <h1>Kiitos tilauksesta</h1>
        <p>Tilaus #{orderId} vastaanotettu.</p>
        <div className="cart__actions">
          <button
            onClick={() => {
              CartAPI.newSession();
              router.push("/shop");
            }}
          >
            Tee uusi tilaus
          </button>
          <Link href="/shop">Takaisin kauppaan</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart container">
      <header className="cart__header">
        <h1>Ostoskori</h1>
        <Link href="/shop">← Kauppaan</Link>
      </header>

      {err && <p className="cart__error">{err}</p>}

      {cart.items.length === 0 ? (
        <div className="cart__empty">
          <p>Ostoskori on tyhjä.</p>
          <Link href="/shop">Siirry kauppaan</Link>
        </div>
      ) : (
        <>
          <div className="cart__content">
            <div className="cart__section">
            <ul className="cart__list">
                {cart.items.map((i) => (
                <li key={i.productId} className="cart__item">
                    <div className="cart__item-top">
                    <div>
                        <div className="cart__item-title">{i.name}</div>
                        <div className="cart__item-meta">
                        {i.category_name} {i.unit && `· ${i.unit}`}
                        </div>
                    </div>

                    <div className="cart__price">
                        {eur(i.price * i.amount)}
                        <div className="cart__price-unit">{eur(i.price)} / kpl</div>
                    </div>
                    </div>

                    <div className="cart__controls">
                    <div className="cart__amount">
                        <button
                        disabled={busy}
                        onClick={() =>
                            mutate(() =>
                            i.amount - 1 <= 0
                                ? CartAPI.remove(i.productId)
                                : CartAPI.setAmount(i.productId, i.amount - 1)
                            )
                        }
                        >
                        -
                        </button>
                        <div className="cart__amount-value">{i.amount}</div>
                        <button
                        disabled={busy}
                        onClick={() => mutate(() => CartAPI.setAmount(i.productId, i.amount + 1))}
                        >
                        +
                        </button>
                    </div>

                    <button disabled={busy} onClick={() => mutate(() => CartAPI.remove(i.productId))}>
                        Poista
                    </button>
                    </div>
                </li>
                ))}
            </ul>

            <div className="cart__summary">
                <span>Yhteensä</span>
                <span className="cart__total">{eur(total)}</span>
            </div>
            </div>
            <form
                className="cart__form"
                onSubmit={(e) => {
                e.preventDefault();
                mutate(async () => {
                    if (!name || !email || !phone) throw new Error("Täytä nimi, email ja puhelin.");
                    const r = await CartAPI.order(name, email, phone);
                    setOrderId(r.orderId);
                });
                }}
            >
                <label className="cart__field">
                <span>Nimi</span>
                <input value={name} onChange={(e) => setName(e.target.value)} />
                </label>

                <label className="cart__field">
                <span>Email</span>
                <input value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>

                <label className="cart__field">
                <span>Puhelin</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </label>

                <button disabled={busy} className="button button--primary">Tee tilaus</button>
            </form>
          </div>
        </>
      )}
    </main>
  );
}
