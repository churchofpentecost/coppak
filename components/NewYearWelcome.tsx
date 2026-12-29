"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "coppak-new-year-2027-dismissed";
const END = Date.parse("2027-01-08T00:00:00+05:00");

export default function NewYearWelcome() {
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
          event.data === "coppak-new-year-continue") dismiss();
    };
    dialog.addEventListener("close", restoreScroll);
    window.addEventListener("message", receive);
    // Load the festive assets only when the greeting will actually be shown.
    if (frameRef.current) frameRef.current.src = "/new-year-2027/index.html";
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
      aria-label="New Year 2027 greetings from the Church of Pentecost Pakistan"
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      style={{ position: "fixed", inset: 0, width: "100%", maxWidth: "none", height: "100%", maxHeight: "none", margin: 0, padding: 0, border: 0, background: "#21151d", color: "#fff7eb", overflow: "hidden", zIndex: 2147483647 }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 16px", flexShrink: 0, background: "#21151d", borderBottom: "1px solid #e6b87844" }}>
          <button type="button" onClick={dismiss} style={{ border: "1px solid #e6b878", background: "transparent", color: "#e6b878", borderRadius: "6px", font: "bold 15px Arial, sans-serif", padding: "10px 16px", cursor: "pointer" }}>Continue to Website ✕</button>
        </div>
        <iframe ref={frameRef} title="New Year 2027 greeting" style={{ display: "block", border: 0, width: "100%", flex: 1, minHeight: 0 }} />
      </div>
    </dialog>
  );
}
