"use client";
import { useState } from "react";
import { ShoppingBag, Plus, Minus, Trash2, Check } from "lucide-react";
import { PLACEHOLDER_PRODUCTS } from "@/lib/placeholders";
import type { CartItem } from "@/lib/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function ShopPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  function add(productId: string) {
    const p = PLACEHOLDER_PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    const size = sizes[productId] ?? p.sizes[0];
    setCart((c) => {
      const found = c.find((i) => i.productId === productId && i.size === size);
      if (found) return c.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { productId, name: p.name, size, qty: 1, priceKes: p.priceKes }];
    });
    setAddedId(productId);
    setTimeout(() => setAddedId((curr) => (curr === productId ? null : curr)), 1200);
  }

  function updateQty(productId: string, size: string, delta: number) {
    setCart((c) =>
      c
        .map((i) =>
          i.productId === productId && i.size === size ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  }

  function removeItem(productId: string, size: string) {
    setCart((c) => c.filter((i) => !(i.productId === productId && i.size === size)));
  }

  const totalCount = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.qty * i.priceKes, 0);

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">06 · G5POT Editions</p>
        <h1>Shop</h1>
        <p className="page-lead">
          Monochrome studio merchandise. Prices and SKUs below are placeholders pending Phase 2 storefront launch.
        </p>
      </header>

      <StaggerGroup className="grid-3">
        {PLACEHOLDER_PRODUCTS.map((p) => {
          const selectedSize = sizes[p.id] ?? p.sizes[0];
          const justAdded = addedId === p.id;
          return (
            <StaggerItem key={p.id}>
              <article className="product-card glass">
                <div className="product-media">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="product-img"
                    />
                  ) : (
                    <div className="tape-thumb-empty">Product Photo Pending</div>
                  )}
                </div>

                <div className="product-body">
                  <div>
                    <span className="eyebrow">Placeholder · Price TBA</span>
                    <h3 style={{ marginTop: "0.3rem" }}>
                      {p.name.replace("[PLACEHOLDER] ", "")}
                    </h3>
                    <p
                      className="mono"
                      style={{ fontSize: "0.9rem", color: "#cbc8c0", marginTop: "0.25rem" }}
                    >
                      KES {p.priceKes.toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
                      Size
                    </p>
                    <div className="size-row" role="group" aria-label={`Sizes for ${p.name}`}>
                      {p.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`size-btn ${selectedSize === s ? "active" : ""}`}
                          onClick={() => setSizes({ ...sizes, [p.id]: s })}
                          aria-pressed={selectedSize === s}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`btn ${justAdded ? "btn-glass" : "btn-primary"}`}
                    onClick={() => add(p.id)}
                    style={{ width: "100%", marginTop: "auto" }}
                  >
                    {justAdded ? (
                      <>
                        <Check size={14} /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={14} /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* Glass Cart Panel */}
      <Reveal delay={0.08}>
        <aside className="cart-panel glass-strong" aria-label="Shopping cart">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: "0.75rem",
              paddingBottom: "0.85rem",
              borderBottom: "1px solid var(--line)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <ShoppingBag size={18} color="#f2f0eb" />
              <h2 style={{ fontSize: "1.9rem", color: "var(--white)" }}>
                Cart ({totalCount})
              </h2>
            </div>
            <p className="mono" style={{ fontSize: "1rem", color: "var(--white)" }}>
              Total: KES {total.toLocaleString()}
            </p>
          </div>

          {cart.length === 0 ? (
            <p style={{ color: "var(--grey)", fontSize: "0.92rem" }}>
              Your cart is empty. Select a size above to add an item.
            </p>
          ) : (
            <div>
              {cart.map((i) => (
                <div key={`${i.productId}-${i.size}`} className="cart-item-row">
                  <div style={{ minWidth: 0 }}>
                    <p style={{ color: "var(--white)", fontWeight: 600 }}>
                      {i.name.replace("[PLACEHOLDER] ", "")}
                    </p>
                    <p className="mono" style={{ fontSize: "0.74rem", color: "var(--grey)" }}>
                      Size {i.size} · KES {(i.qty * i.priceKes).toLocaleString()}
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => updateQty(i.productId, i.size, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span
                        className="mono"
                        style={{ minWidth: 20, textAlign: "center", fontSize: "0.8rem" }}
                      >
                        {i.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(i.productId, i.size, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="player-icon-btn"
                      onClick={() => removeItem(i.productId, i.size)}
                      aria-label={`Remove ${i.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <button type="button" className="btn btn-primary" disabled>
              Checkout Available in Phase 2
            </button>
            <span className="eyebrow">M-Pesa + Card via Aggregator</span>
          </div>

          <p className="notice">
            Security guarantee: prices are always re-validated server-side at checkout; browser totals are never trusted. No card details are stored on this platform.
          </p>
        </aside>
      </Reveal>
    </>
  );
}
