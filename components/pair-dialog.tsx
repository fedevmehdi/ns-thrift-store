"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Pair } from "@/lib/store";
import PairDetails from "./pair-details";

export default function PairDialog({
  pair,
  alternatives,
  saved,
  toggle,
  close,
}: {
  pair: Pair;
  alternatives: Pair[];
  saved: boolean;
  toggle: () => void;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const focused = document.activeElement;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      if (focused instanceof HTMLElement && focused.isConnected)
        focused.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="pair-dialog"
      aria-labelledby="pair-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-tools">
        <button
          className="icon-btn close"
          onClick={close}
          aria-label="Close pair details"
        >
          <X size={18} />
        </button>
      </div>
      <div className="dialog-body">
        <PairDetails
          pair={pair}
          alternatives={alternatives}
          save={{ active: saved, toggle }}
        />
      </div>
    </dialog>
  );
}
