import { useCallback, useEffect, useRef, useState } from "react";
import { COVERS, type Cover } from "../lib/covers";
import FlexCarousel, { type FlexCarouselItem } from "./FlexCarousel";

const ITEMS: FlexCarouselItem[] = COVERS.map((cover) => ({
  src: cover.art,
  alt: `${cover.title} — ${cover.artist}`,
  title: cover.title,
  subtitle: cover.artist,
}));

interface Lit {
  layers: [Cover, Cover];
  on: 0 | 1;
}

const FIRST: Lit = { layers: [COVERS[0], COVERS[0]], on: 0 };

const LIGHT_LAYER =
  "absolute top-[-4%] bottom-[-4%] left-[calc(var(--spacing-gutter)_+_160px)] right-[-6%] bg-cover bg-center bg-no-repeat blur-[110px] saturate-[1.3] transition-opacity duration-[1600ms] ease-lp motion-reduce:transition-none " +
  "[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%,#000_70%,transparent_100%)] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%,#000_70%,transparent_100%)]";

interface CoverFlowProps {
  onActive?: (cover: Cover) => void;
}

export function CoverFlow({ onActive }: CoverFlowProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<Lit>(FIRST);

  const onCover = useCallback(
    (index: number) => {
      const cover = COVERS[index];
      if (!cover) return;
      onActive?.(cover);
      setLit((state) => {
        if (state.layers[state.on].art === cover.art) return state;
        const on: 0 | 1 = state.on === 0 ? 1 : 0;
        const layers: [Cover, Cover] = [state.layers[0], state.layers[1]];
        layers[on] = cover;
        return { layers, on };
      });
    },
    [onActive],
  );

  const current = lit.layers[lit.on];

  useEffect(() => {
    const root = hostRef.current?.closest<HTMLElement>("[data-koe-root]");
    root?.style.setProperty("--lp-cover", `url("${current.art}")`);
  }, [current.art]);

  useEffect(() => {
    const root = hostRef.current?.closest<HTMLElement>("[data-koe-root]");
    return () => {
      root?.style.removeProperty("--lp-cover");
    };
  }, []);

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-base"
        aria-hidden
      >
        {lit.layers.map((cover, i) => (
          <div
            key={i}
            className={`${LIGHT_LAYER} ${i === lit.on ? "opacity-50" : "opacity-0"}`}
            style={{ backgroundImage: `url("${cover.art}")` }}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#060708_0%,#060708_calc(var(--spacing-gutter)_+_150px),#060708d1_calc(var(--spacing-gutter)_+_320px),#0607084d_calc(var(--spacing-gutter)_+_520px),#06070800_calc(var(--spacing-gutter)_+_780px))]" />
      </div>

      <div
        ref={hostRef}
        className="pointer-events-auto absolute top-0 right-0 bottom-0 left-[calc(var(--spacing-gutter)_+_430px)] z-[1] [-webkit-mask-image:linear-gradient(to_right,transparent_0,#000_88px)] [mask-image:linear-gradient(to_right,transparent_0,#000_88px)]"
      >
        <FlexCarousel
          items={ITEMS}
          preset="liquid"
          intro="rise"
          fit="square"
          cardHeight={0.46}
          gap={10}
          radius={14}
          autoplay
          focusOnClick={false}
          interval={3.6}
          captions
          ariaLabel="Featured covers"
          onChange={onCover}
        />
      </div>
    </>
  );
}
