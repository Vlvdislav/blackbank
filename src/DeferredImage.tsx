import React, { useEffect, useRef, useState } from "react";
import { limited } from "./quality";

// Keep offscreen textures out of the browser's initial request queue.
export function DeferredImage({
  src,
  srcSet,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setReady(true);
        }
      },
      { rootMargin: limited() ? "380px" : "640px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  const background = src?.endsWith(".webp") && !srcSet;
  const small = limited() || (background && innerWidth < 960);
  return (
    <img
      {...props}
      ref={ref}
      decoding="async"
      loading="eager"
      fetchPriority="low"
      srcSet={ready && !small ? srcSet : undefined}
      src={
        ready ? (small ? src?.replace(".webp", "-sm.webp") : src) : undefined
      }
    />
  );
}
