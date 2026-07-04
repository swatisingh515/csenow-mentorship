"use client";

import { useEffect, useState } from "react";

// Lightweight toast matching the original `.toast` styling.
// Any client code calls `toast(msg, emoji)`; this component listens for the
// custom event and shows the message for 3s.

type Detail = { msg: string; em: string };

export function toast(msg: string, em = "✅") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<Detail>("csn-toast", { detail: { msg, em } }));
}

export function Toaster() {
  const [state, setState] = useState<Detail | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    function handler(e: Event) {
      const detail = (e as CustomEvent<Detail>).detail;
      setState(detail);
      setShow(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setShow(false), 3000);
    }
    window.addEventListener("csn-toast", handler);
    return () => {
      window.removeEventListener("csn-toast", handler);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!state) return null;
  return (
    <div className={`toast${show ? " show" : ""}`}>
      {state.em} {state.msg}
    </div>
  );
}
