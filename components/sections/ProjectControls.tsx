"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProjectControls() {
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(true);

  useEffect(() => {
    const list = document.getElementById("project-list");
    if (!list) return;

    const update = () => {
      setStart(list.scrollLeft <= 1);
      setEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
    };
    const observer = new ResizeObserver(update);
    observer.observe(list);
    if (list.firstElementChild) observer.observe(list.firstElementChild);
    list.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const list = document.getElementById("project-list");
    const card = list?.firstElementChild;
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap);
    list.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap) });
  }

  if (start && end) return null;

  const style = "grid size-10 place-items-center rounded-full border border-foreground/15 text-foreground transition-colors enabled:hover:bg-foreground/10 disabled:opacity-30 md:size-11";

  return (
    <div className="flex shrink-0 gap-2">
      <button type="button" aria-label="Previous project" aria-controls="project-list"
        className={style} disabled={start} onClick={() => move(-1)}>
        <ChevronLeft size={20} aria-hidden />
      </button>
      <button type="button" aria-label="Next project" aria-controls="project-list"
        className={style} disabled={end} onClick={() => move(1)}>
        <ChevronRight size={20} aria-hidden />
      </button>
    </div>
  );
}
