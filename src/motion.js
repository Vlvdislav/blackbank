import { limited } from "./quality";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function hero(root) {
  const host = root.querySelector(".stage"),
    poster = host.querySelector(".poster"),
    button = root.querySelector("button");
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const started = performance.now();
    let model,
      observer,
      timeline,
      exit,
      disposed = false;
    function stop() {
      disposed = true;
      observer?.disconnect();
      timeline?.kill();
      exit?.scrollTrigger?.kill();
      exit?.revert();
      model?.destroy();
      button.hidden = true;
      button.onclick = null;
      poster.hidden = false;
    }
    // Fonts and poster take priority over the optional WebGL bundle.
    Promise.all([
      document.fonts.ready,
      ...Array.from(poster.querySelectorAll("img"), (img) => img.decode()),
    ])
      .then(async () => {
        if (disposed || !document.createElement("canvas").getContext("webgl2"))
          throw Error("Static poster");
        if (limited()) await new Promise((resolve) => setTimeout(resolve, 750));
        if (disposed) throw Error("Disposed");
        return import("./card.js");
      })
      .then(({ mountCard }) => {
        if (disposed) return;

        model = mountCard(
          host,
          () => {
            if (disposed) return;
            poster.hidden = true;
            button.hidden = false;
            button.onclick = model.flip;
            observer = new IntersectionObserver(([entry]) =>
              model.play(entry.isIntersecting),
            );
            observer.observe(root);
            timeline = gsap.timeline();
            if (
              performance.now() - started < 1200 &&
              root.getBoundingClientRect().top >= -10
            )
              model.replay();
            else host.dataset.settled = "true";
            exit = gsap.to(host.parentElement, {
              yPercent: -6,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 0.45,
              },
            });
          },
          stop,
        );
      })
      .catch(stop);
    return stop;
  });
  return () => media.revert();
}
import variants from "./steps.json";
export function steps(root, rotate) {
  const panels = Array.from(root.querySelectorAll("[data-step]"));
  if (panels.length !== 4) throw Error("Expected four steps");
  const media = gsap.matchMedia();
  media.add(
    "(min-width: 1024px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)",
    () => {
      const pose = { progress: 0 };
      function update() {
        const i = Math.min(2, Math.floor(pose.progress)),
          t = pose.progress - i;
        const mix = (k) =>
          gsap.utils.interpolate(variants[i][k], variants[i + 1][k], t);
        rotate((mix("z") * Math.PI) / 180, mix("width") / 312, pose.progress);
      }
      update();
      gsap.set(panels, { gridArea: "1 / 1", autoAlpha: 0 });
      gsap.set(panels[0], { autoAlpha: 1 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          pin: true,
          start: "top top",
          end: () => "+=" + 3 * innerHeight,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });
      variants.slice(1).forEach((_, i) => {
        tl.to(pose, { progress: i + 1, duration: 1, onUpdate: update }, i);
        tl.to(panels[i], { autoAlpha: 0, y: -20, duration: 0.22 }, i + 0.32);
        tl.fromTo(
          panels[i + 1],
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.24 },
          i + 0.54,
        );
      });
      return () => {
        panels.forEach((element) => element.removeAttribute("style"));
        rotate((variants[0].z * Math.PI) / 180, 1, 0);
      };
    },
  );
  return () => media.revert();
}
