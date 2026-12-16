"use client";

import { useEffect, useRef } from "react";

const SEQ: (number | string)[] = [1, 0, 4, "W", 6, 2];
const BASE = { r: 181, w: 3, o: 32 };

export default function LiveScoreboard() {
  const sbRef = useRef<HTMLElement>(null);
  const runsRef = useRef<HTMLSpanElement>(null);
  const wkRef = useRef<HTMLSpanElement>(null);
  const ovRef = useRef<HTMLSpanElement>(null);
  const crrRef = useRef<HTMLElement>(null);
  const toRef = useRef<HTMLElement>(null);
  const ballRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const E = {
      r: runsRef.current,
      w: wkRef.current,
      o: ovRef.current,
      c: crrRef.current,
      t: toRef.current,
    };
    const sb = sbRef.current;
    const balls = ballRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!E.r || !E.w || !E.o || !E.c || !E.t || !sb) return;
    const scoreboard = sb;

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    function set(el: HTMLElement, v: string | number) {
      if (el.textContent !== String(v)) {
        el.textContent = String(v);
        el.classList.remove("flip");
        void el.offsetWidth;
        el.classList.add("flip");
      }
    }

    function paint(r: number, w: number, i: number, thisOver: number) {
      set(E.r!, r);
      set(E.w!, w);
      E.o!.textContent = `${BASE.o}.${i}`;
      const tot = BASE.o + i / 6;
      E.c!.textContent = (r / tot).toFixed(2);
      set(E.t!, thisOver);
    }

    function show(k: number) {
      const v = SEQ[k];
      const b = balls[k];
      b.textContent = v === 0 ? "•" : String(v);
      b.className =
        "ball on " + (v === "W" ? "bw" : v === 4 ? "b4" : v === 6 ? "b6" : `b${v}`);
    }

    function run() {
      let k = 0;
      let r = BASE.r;
      let w = BASE.w;
      let to = 0;
      balls.forEach((b) => {
        b.className = "ball";
        b.textContent = "";
      });
      paint(r, w, 0, 0);

      (function step() {
        if (k >= 6) {
          timeouts.push(setTimeout(run, 2600));
          return;
        }
        const v = SEQ[k];
        show(k);
        if (v === "W") {
          w++;
          scoreboard.classList.remove("shake");
          void scoreboard.offsetWidth;
          scoreboard.classList.add("shake");
        } else {
          r += Number(v);
          to += Number(v);
        }
        k++;
        paint(r, w, k, to);
        timeouts.push(setTimeout(step, 950));
      })();
    }

    if (reduce) {
      SEQ.forEach((_, k) => {
        show(k);
        balls[k].style.transform = "scale(1)";
      });
      paint(BASE.r + 13, BASE.w + 1, 6, 13);
    } else {
      timeouts.push(setTimeout(run, 1300));
    }

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <aside className="sb" id="sb" ref={sbRef} aria-label="Sample live scoreboard">
      <div className="sbh mono">
        <span className="live">LIVE</span>
        <span>SAMPLE MATCH</span>
      </div>
      <div className="teams">
        <span>Team A</span>
        <span>Team B</span>
      </div>
      <div className="score mono">
        <span>
          <span className="num" ref={runsRef}>
            181
          </span>
          /
          <span className="num" ref={wkRef}>
            3
          </span>
        </span>
        <small>
          (<span ref={ovRef}>32.0</span>)
        </small>
      </div>
      <div className="row2 mono">
        <span>
          CRR <b ref={crrRef}>5.66</b>
        </span>
        <span>
          THIS OVER <b className="num" ref={toRef}>
            0
          </b>
        </span>
      </div>
      <div className="over" id="over">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="ball"
            ref={(el) => {
              ballRefs.current[i] = el;
            }}
          />
        ))}
      </div>
      <div className="demo mono">DEMO DATA · TIMES IN PKT ON CRICLENZ</div>
    </aside>
  );
}