"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "coppak-christmas-2026-dismissed";
const END = Date.parse("2027-01-02T00:00:00+05:00");

export default function ChristmasWelcome() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  function dismiss() {
    try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || Date.now() >= END || typeof dialog.showModal !== "function") return;
    try { if (sessionStorage.getItem(STORAGE_KEY)) return; } catch {}
    const previousOverflow = document.body.style.overflow;
    const restoreScroll = () => { document.body.style.overflow = previousOverflow; };
    const receive = (event: MessageEvent) => {
      if (event.origin === window.location.origin &&
          event.source === frameRef.current?.contentWindow &&
          event.data === "coppak-christmas-continue") dismiss();
    };
    dialog.addEventListener("close", restoreScroll);
    window.addEventListener("message", receive);
    // Load the festive assets only when the greeting will actually be shown.
    if (frameRef.current) frameRef.current.src = "/christmas-2026/index.html";
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("message", receive);
      dialog.removeEventListener("close", restoreScroll);
      if (dialog.open) dialog.close();
      restoreScroll();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Christmas greetings from the Church of Pentecost Pakistan"
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      style={{ position: "fixed", inset: 0, width: "100%", maxWidth: "none", height: "100%", maxHeight: "none", margin: 0, padding: 0, border: 0, background: "#081525", color: "#fff6e7", overflow: "hidden", zIndex: 2147483647 }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 16px", flexShrink: 0, background: "#081525", borderBottom: "1px solid #e9c37b44" }}>
          <button type="button" onClick={dismiss} style={{ border: "1px solid #e9c37b", background: "transparent", color: "#f4d89f", borderRadius: "6px", font: "bold 15px Arial, sans-serif", padding: "10px 16px", cursor: "pointer" }}>Continue to Website ✕</button>
        </div>
        <iframe ref={frameRef} title="Christmas 2026 greeting in English and Urdu" style={{ display: "block", border: 0, width: "100%", flex: 1, minHeight: 0 }} />
      </div>
    </dialog>
  );
}
