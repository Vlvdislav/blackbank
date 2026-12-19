import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero, steps } from "./motion";
import variants from "./steps.json";
gsap.registerPlugin(ScrollTrigger);
export function animate() {
  const get = (s: string) => document.querySelector<HTMLElement>(s)!;
  const motion = gsap.matchMedia();
  const stop = hero(get("#hero"));
  const pin = get("#pin"),
    host = get(".plate");

  let model: ReturnType<typeof import("./plate").plate> | undefined;
  const end = steps(pin, update);
  function update(z: number, scale: number, p: number) {
    const i = Math.min(2, Math.floor(p)),
      t = p - i;
    const mix = (a: number, b: number) => a + (b - a) * t;
    const face = get(".plate>div>div");
    face.style.transform = "rotate(" + -z + "rad) scale(" + scale + ")";
    document
      .querySelectorAll<HTMLElement>(".marker")
      .forEach(
        (el, k) =>
          (el.style.top =
            mix(variants[i].markersY[k], variants[i + 1].markersY[k]) + "px"),
      );
    document
      .querySelectorAll<HTMLElement>(".progress div")
      .forEach(
        (el, k) =>
          (el.style.background = gsap.utils.interpolate(
            "#55555a",
            "#ff6936",
            Math.min(1, Math.max(0, 1 + p - k)),
          )),
      );
    get(".refraction").style.transform =
      "translateX(" + Math.sin(p * Math.PI) * 55 + "px)";
    model?.update(z, scale, p);
  }
  motion.add(
    "(min-width:1024px) and (min-height:540px) and (prefers-reduced-motion:no-preference)",
    () => {
      let disposed = false;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          import("./plate")
            .then(({ plate }) => {
              if (
                disposed ||
                !document.createElement("canvas").getContext("webgl2")
              )
                return;
              model = plate(host);
              const st = ScrollTrigger.getAll().find((x) => x.pin === pin);
              const p = (st?.progress ?? 0) * 3,
                i = Math.min(2, Math.floor(p));
              const mix = (k: "z" | "width") =>
                gsap.utils.interpolate(
                  variants[i][k],
                  variants[i + 1][k],
                  p - i,
                );
              update((mix("z") * Math.PI) / 180, mix("width") / 312, p);
            })
            .catch(() => {});
        },
        { rootMargin: "500px" },
      );
      io.observe(host);
      return () => {
        disposed = true;
        io.disconnect();
        model?.destroy();
        model = undefined;
      };
    },
  );
  motion.add("(prefers-reduced-motion:no-preference)", () => {
    const mobile = innerWidth < 960;
    document.querySelectorAll("figure").forEach((f) => {
      const window = f.firstElementChild!,
        picture = window.firstElementChild!;
      const scrollTrigger = {
        trigger: window,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
      };
      gsap.fromTo(picture, { y: -24 }, { y: 24, ease: "none", scrollTrigger });
      gsap.fromTo(
        f.querySelectorAll(":scope>p,:scope>div:last-child"),
        { y: 12 },
        { y: -12, ease: "none", scrollTrigger },
      );
      gsap.fromTo(
        window,
        { clipPath: "inset(0 0 18% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.8,
          scrollTrigger: { trigger: window, start: "top 94%", once: true },
        },
      );
      gsap.from(f.querySelector("figcaption"), {
        opacity: 0,
        duration: 0.45,
        scrollTrigger: {
          trigger: f.querySelector("figcaption"),
          start: "top 90%",
          once: true,
        },
      });
    });
    gsap.to(".glow", {
      y: 80,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      },
    });
    gsap.utils
      .toArray<HTMLElement>(".lines")
      .forEach((el) =>
        gsap.fromTo(
          el,
          { x: mobile ? -6 : -18 },
          {
            x: mobile ? 6 : 18,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          },
        ),
      );
    gsap.from(".case img", {
      scale: 1.04,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: { trigger: ".case", start: "top 88%", once: true },
    });
    gsap.fromTo(
      ".wordmark",
      { "--shine": "120%" },
      {
        "--shine": "-20%",
        duration: 1,
        scrollTrigger: { trigger: ".wordmark", start: "top 99%", once: true },
      },
    );
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  return () => {
    window.removeEventListener("load", refresh);
    motion.revert();
    end();
    stop();
  };
}
