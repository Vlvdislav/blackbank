import React from "react";
import { createRoot } from "react-dom/client";
import { Hero, Journal, Steps, FAQ, Contacts } from "./Layout";
import "./style.scss";
import "./positions.scss";
import "./responsive.scss";
import "./step-fit.scss";
function resize() {
  const w = document.documentElement.clientWidth;
  document.documentElement.style.setProperty(
    "--heightScale",
    String(innerHeight / 1080),
  );
  document.documentElement.style.setProperty(
    "--scale",
    String(w / (w < 640 ? 390 : w < 1024 ? 768 : 1920)),
  );
}
resize();
window.addEventListener("resize", resize);
import { animate } from "./animate";
function App() {
  React.useLayoutEffect(animate, []);
  return (
    <>
      <Hero />
      <Journal />
      <div id="pin">
        <Steps />
      </div>
      <FAQ />
      <Contacts />
    </>
  );
}
createRoot(document.querySelector("main")!).render(<App />);
