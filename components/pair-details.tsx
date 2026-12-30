"use client";

import PairGallery from "./pair-gallery";
import PairPrice from "./pair-price";
import PairCondition from "./pair-condition";
import SizeGuide from "./size-guide";
import { useId, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy, Heart } from "lucide-react";
import { hasPromotions, quotePromotion } from "@/lib/promotions";
import {
  chatLink,
  followLink,
  listedPrice,
  pairPath,
  priceLabel,
  sizeSystems,
  statusLabel,
  type Pair,
} from "@/lib/store";

const subscribeOrigin = () => () => {};
const clientOrigin = () => window.location.origin;
const serverOrigin = () => process.env.NEXT_PUBLIC_SITE_URL || "";

export default function PairDetails({
  pair,
  alternatives,
  save,
  fullPage = false,
}: {
  pair: Pair;
  alternatives: Pair[];
  save?: { active: boolean; toggle: () => void };
  fullPage?: boolean;
}) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">(
    "idle",
  );
  const promoId = useId();
  const [promoInput, setPromoInput] = useState("");
  const [promoResult, setPromoResult] = useState<ReturnType<typeof quotePromotion>>();
  const origin = useSyncExternalStore(
    subscribeOrigin,
    clientOrigin,
    serverOrigin,
  );
  const url = origin + pairPath(pair.id);
  const sample = pair.status === "sample";
  const canOrder = pair.status === "available";
  const unavailable = pair.status === "sold" || pair.status === "reserved";
  const Heading = fullPage ? "h1" : "h2";
  const promoEligible = hasPromotions && canOrder && pair.salePrice === undefined;
  const promo = promoEligible && promoResult && "code" in promoResult ? promoResult : undefined;
  const promoError = promoResult && "error" in promoResult ? promoResult.error : undefined;
  const total = promo?.total ?? listedPrice(pair);
  const promoLine = promo
    ? ` Promo code ${promo.code} saves ${priceLabel(promo.savings)} off ${priceLabel(pair.price)}.`
    : "";
  const message = `Hi NS Thrifts! ${sample ? "Do you have a pair similar to" : "I'd like to order"} ${pair.name} (${pair.id}), EU ${pair.sizeEU}, ${priceLabel(total)}.${promoLine} ${url}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        new URL(pairPath(pair.id), window.location.origin).href,
      );
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }
  return (
    <>
      <div className="pair-heading">
        <div className="eyebrow">
          <i />
          {pair.category} / {pair.id}
        </div>
        <Heading id="pair-title">{pair.name}</Heading>
        <div className="detail-price"><PairPrice regular={pair.price} total={total} /></div>
        <span className={`stock-state ${pair.status}`}>
          {statusLabel[pair.status]}
        </span>
      </div>
      <PairGallery pair={pair} />
      <div className="detail-copy">
        <dl>
          <div>
            <dt>EU size</dt>
            <dd>{pair.sizeEU}</dd>
          </div>
          <div>
            <dt>PK size</dt>
            <dd>{pair.sizePK || "Unconfirmed"}</dd>
          </div>
          {pair.insoleCm && (
            <div>
              <dt>Insole, heel to toe</dt>
              <dd>{pair.insoleCm} cm</dd>
            </div>
          )}
          <div>
            <dt>Condition</dt>
            <dd><PairCondition pair={pair} /></dd>
          </div>
        </dl>
        <details className="other-sizes">
          <summary>Other sizes (UK &amp; US)<ChevronDown size={16} /></summary>
          <dl>
            {(["sizeUK", "sizeUSMen", "sizeUSWomen"] as const).map((key) => (
              <div key={key}>
                <dt>{sizeSystems[key]} size</dt>
                <dd>{pair[key] || "Unconfirmed"}</dd>
              </div>
            ))}
          </dl>
        </details>
        <SizeGuide sizeEU={pair.sizeEU} />
        <p>{pair.notes}</p>
        {sample && (
          <p className="sample-note">
            Illustrative listing. Photos, measurements, and pricing are
            examples.
          </p>
        )}
        {promoEligible && (
          <form
            className="promo-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!promo) setPromoResult(quotePromotion(promoInput, pair.price));
            }}
          >
            <label htmlFor={promoId}>Promo code</label>
            <div className="promo-entry">
              <input
                id={promoId}
                name="promo"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={24}
                value={promoInput}
                readOnly={!!promo}
                aria-invalid={!!promoError}
                aria-describedby={`${promoId}-result`}
                onChange={(event) => {
                  setPromoInput(event.target.value);
                  setPromoResult(undefined);
                }}
              />
              {promo ? (
                <button type="button" className="button" onClick={() => {
                  setPromoResult(undefined);
                  setPromoInput("");
                }}>
                  Remove
                </button>
              ) : (
                <button className="button" type="submit" disabled={!promoInput.trim()}>
                  Apply
                </button>
              )}
            </div>
            <p id={`${promoId}-result`} className={promoError ? "promo-error" : "promo-result"} role="status">
              {promoError ?? (promo
                ? `${promo.code} applied. Pair total ${priceLabel(promo.total)} before delivery.`
                : "")}
            </p>
          </form>
        )}
        {(canOrder || sample) && (
          <a
            className="button dark"
            target="_blank"
            rel="noreferrer"
            href={chatLink(message)}
          >
            {sample ? "Ask on WhatsApp" : "Order on WhatsApp"}
            <ArrowUpRight size={16} />
          </a>
        )}
        {unavailable && (
          <div className="sold-next">
            <p>
              {pair.status === "sold"
                ? "This one-of-one pair has sold."
                : "Someone has reserved this pair."}
            </p>
            {alternatives.length > 0 && (
              <div>
                <strong>Available in EU {pair.sizeEU}</strong>
                {alternatives.map((p) => (
                  <a key={p.id} href={pairPath(p.id)}>
                    {p.name} · {priceLabel(listedPrice(p))} ↗
                  </a>
                ))}
              </div>
            )}
            <a
              className="text-link"
              href={followLink(pair.sizeEU)}
              target="_blank"
              rel="noreferrer"
            >
              Request one EU {pair.sizeEU} drop alert <ArrowUpRight size={15} />
            </a>
          </div>
        )}
        <div className="pair-actions">
          {save && (
            <button
              className="save-detail"
              onClick={save.toggle}
              aria-pressed={save.active}
            >
              <Heart size={16} fill={save.active ? "currentColor" : "none"} />
              {save.active ? "Saved" : "Save pair"}
            </button>
          )}
          <button className="save-detail" onClick={copy}>
            {copyState === "copied" ? <Check size={16} /> : <Copy size={16} />}{" "}
            {copyState === "copied" ? "Link copied" : "Copy pair link"}
          </button>
        </div>
        <span className="sr-only" role="status">
          {copyState === "copied" ? "Pair link copied" : ""}
        </span>
        {copyState === "manual" && (
          <label className="manual-copy">
            Copy this link
            <input readOnly value={url} onFocus={(e) => e.target.select()} />
          </label>
        )}
      </div>
    </>
  );
}
