import React from "react";
import { telegram } from "./content.json";
import "./ticket.scss";

async function tear(event: React.MouseEvent<HTMLAnchorElement>) {
  const link = event.currentTarget;
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.shiftKey ||
    event.button !== 0
  )
    return;
  if (link.dataset.tearing) {
    event.preventDefault();
    return;
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !link.animate)
    return;
  event.preventDefault();
  link.dataset.tearing = "true";
  const stub = link.querySelector<HTMLElement>(".stub")!;
  const paper = link.querySelector<HTMLElement>(".paper")!;
  const duration = 560;
  const pull = paper.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-4px)", offset: 0.43 },
      { transform: "translateX(1px)", offset: 0.65 },
      { transform: "translateX(0)" },
    ],
    duration,
  );
  // Pivot around the last unbroken perforation, then release the stub.
  const rip = stub.animate(
    [
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: "translate(0,0) rotate(4deg)", offset: 0.22 },
      { transform: "translate(1px,0) rotate(14deg)", offset: 0.47 },
      {
        transform: "translate(18px,-5px) rotate(22deg)",
        opacity: 1,
        offset: 0.64,
      },
      { transform: "translate(55px,31px) rotate(39deg)", opacity: 0 },
    ],
    { duration, fill: "forwards" },
  );
  function reset() {
    delete link.dataset.tearing;
    pull.cancel();
    rip.cancel();
    window.removeEventListener("pageshow", reset);
  }
  window.addEventListener("pageshow", reset);
  try {
    await rip.finished;
    if (link.isConnected) window.location.assign(link.href);
  } finally {
    // Restore the ticket if the native Telegram app handled the link.
    window.setTimeout(reset, 1000);
  }
}
export function Ticket() {
  return (
    <a className="ticket" href={telegram} onClick={tear}>
      <span className="paper">Написать в telegram</span>
      <span className="stub" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
