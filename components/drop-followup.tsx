"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { followLink, sizeSystems, type SizeSystem } from "@/lib/store";

export default function DropFollowup() {
  const [size, setSize] = useState("");
  const [system, setSystem] = useState<SizeSystem>("sizeEU");
  const target = new URL(followLink(size, system));
  return (
    <section
      className="followup"
      id="next-drop"
      aria-labelledby="followup-title"
    >
      <div className="wrap followup-inner">
        <div>
          <h2 id="followup-title">YOUR SIZE, NEXT DROP.</h2>
          <p>
            Send us your shoe size. We’ll message you once when a matching pair
            comes in. Reply STOP to cancel.
          </p>
        </div>
        <form
          action={target.origin + target.pathname}
          method="get"
          target="_blank"
          rel="noreferrer"
        >
          <input
            type="hidden"
            name="text"
            value={target.searchParams.get("text") || ""}
          />
          <label htmlFor="alert-size">My shoe size</label>
          <div>
            <select
              aria-label="Alert size system"
              value={system}
              onChange={(e) => setSystem(e.target.value as SizeSystem)}
            >
              {Object.entries(sizeSystems).map(([key, label]) => (
                <option value={key} key={key}>
                  {label}
                </option>
              ))}
            </select>
            <input
              required
              id="alert-size"
              type="number"
              inputMode="decimal"
              min="1"
              max="99"
              step="any"
              placeholder={system === "sizeEU" ? "e.g. 42" : "e.g. 8"}
              value={size}
              onChange={(e) => setSize(e.target.value)}
            />
            <button className="button dark" type="submit">
              Request on WhatsApp <ArrowUpRight size={16} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
