import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, Heart } from "lucide-react";
import type { Settings, SceneId } from "./types";
import { scenes } from "./scenes";

export default function SceneStrip({
  settings: s,
  previews,
  choose,
  browse,
  reduced,
}: {
  settings: Settings;
  previews: Record<string, string>;
  choose: (id: SceneId) => void;
  browse: () => void;
  reduced: boolean;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const el = rail.current!;
    const update = () =>
      setEdges({
        start: el.scrollLeft < 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  const behaviour = reduced ? "instant" : "smooth";
  useEffect(() => {
    rail.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: behaviour,
      });
  }, [s.scene, behaviour]);
  const scroll = (direction: number) => {
    const el = rail.current!;
    el.scrollBy({
      left: direction * el.clientWidth * 0.85,
      behavior: behaviour,
    });
  };
  return (
    <nav aria-label="Scenes" className="film">
      <div className="rail-wrap">
        <div
          className="rail"
          ref={rail}
          onWheel={(ev) => {
            if (!ev.ctrlKey && Math.abs(ev.deltaY) > Math.abs(ev.deltaX))
              ev.currentTarget.scrollLeft += ev.deltaY;
          }}
        >
          {scenes.map((item) => (
            <button
              key={item.id}
              aria-pressed={s.scene === item.id}
              onClick={() => choose(item.id)}
              className="frame"
              style={{ backgroundColor: item.palettes[0].colors[0] }}
            >
              {previews[item.id] && <img alt="" src={previews[item.id]} />}
              {s.favourites.includes(item.id) && (
                <Heart size={13} fill="currentColor" />
              )}
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        {!edges.start && (
          <button
            className="scroll earlier"
            aria-label="Earlier scenes"
            onClick={() => scroll(-1)}
          >
            <ChevronLeft />
          </button>
        )}
        {!edges.end && (
          <button
            className="scroll later"
            aria-label="More scenes"
            onClick={() => scroll(1)}
          >
            <ChevronRight />
          </button>
        )}
      </div>
      <button className="browse" onClick={browse}>
        <LayoutGrid size={21} />
        <span>All scenes</span>
      </button>
    </nav>
  );
}
