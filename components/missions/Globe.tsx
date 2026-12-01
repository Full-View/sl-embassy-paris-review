"use client";

import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import type { LineString } from "geojson";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { DISTANCE_KM, GEO, HOME, LOCALES, MISSIONS, isRtl, localName, type Mission } from "./data";
import { MissionLink } from "./MissionLink";

export type GlobeHandle = {
  /** Spin to a mission and open its popup. */
  select(m: Mission): void;
  /** Scroll the globe into view, then select. */
  focus(m: Mission): void;
  /** Select a random mission other than the open one. */
  surprise(): void;
};

type Props = {
  lang: string;
  t: (key: string) => string;
  onShowInList: (m: Mission) => void;
  ref?: Ref<GlobeHandle>;
};

type Engine = GlobeHandle & { closePop(): void; setLabels(lang: string): void };

type DotNode = {
  m: Mission;
  ll: [number, number];
  arc: LineString;
  arcPath: SVGPathElement;
  g: SVGGElement;
  label?: SVGTextElement;
  x: number;
  y: number;
  visible: boolean;
};

const NS = "http://www.w3.org/2000/svg";
const C = 300; // viewBox centre
const R = 258; // globe radius
const LABEL_OFFSETS: Record<string, [number, number, "start" | "end"]> = {
  paris: [-11, 18, "end"],
  brussels: [11, -9, "start"],
};

const DEFS =
  '<radialGradient id="gO" cx="38%" cy="32%" r="78%"><stop offset="0" stop-color="#2479C4"/><stop offset=".55" stop-color="#0D4580"/><stop offset="1" stop-color="#05203F"/></radialGradient>' +
  '<radialGradient id="gH"><stop offset=".8" stop-color="#8BD8FF" stop-opacity=".45"/><stop offset="1" stop-color="#8BD8FF" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="gS" cx="30%" cy="24%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="gD" cx="50%" cy="50%" r="50%"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>';

export function Globe({ lang, t, onShowInList, ref }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  // Latest language, read by the imperative tooltip and labels.
  const langRef = useRef(lang);
  const [open, setOpen] = useState<Mission | null>(null);
  const [popAnim, setPopAnim] = useState(0);

  useEffect(() => {
    const svg = svgRef.current!;
    const wrap = wrapRef.current!;
    const tip = tipRef.current!;
    const pop = popRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const proj = geoOrthographic().scale(R).translate([C, C]).clipAngle(90).precision(0.5);
    const path = geoPath(proj);
    const graticule = geoGraticule10();
    const rot: [number, number, number] = [22, -18, 0];

    function el<K extends keyof SVGElementTagNameMap>(
      tag: K,
      attrs: Record<string, string | number>,
      parent: Element = svg,
    ): SVGElementTagNameMap[K] {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, String(attrs[k]));
      parent.appendChild(e);
      return e;
    }

    // ---- static layers ----
    el("defs", {}).innerHTML = DEFS;
    el("circle", { cx: C, cy: C, r: R + 32, fill: "url(#gH)" });
    el("circle", { cx: C, cy: C, r: R, fill: "url(#gO)" });
    const gGrat = el("path", { class: "g-grat" });
    const gLand = el("path", { class: "g-land" });
    const gBord = el("path", { class: "g-bord" });
    const gSL = el("path", { class: "g-sl" });
    el("circle", { cx: C, cy: C, r: R, fill: "url(#gD)", "pointer-events": "none" });
    el("circle", { cx: C, cy: C, r: R, fill: "url(#gS)", "pointer-events": "none" });
    const arcsG = el("g", {});
    const fxG = el("g", {});
    const dotsG = el("g", {});

    // ---- mission dots and arcs from Freetown ----
    const nodes: DotNode[] = MISSIONS.map((m) => {
      const ll: [number, number] = [m.lon, m.lat];
      const live = !!m.live;
      const arcPath = el("path", { class: "g-arc" + (live ? " live" : "") }, arcsG);
      const g = el("g", { class: "g-dot" + (live ? " live" : "") }, dotsG);
      if (live) {
        el("circle", { r: 7, class: "pulse" }, g);
        el("circle", { r: 7, class: "pulse p2" }, g);
      }
      el("circle", { r: live ? 7 : 3.8, class: "core" }, g);
      let label: SVGTextElement | undefined;
      if (live) {
        const [x, y, anchor] = LABEL_OFFSETS[m.id] ?? [10, 4, "start"];
        label = el("text", { x, y, "text-anchor": anchor, class: "g-lbl" }, g);
      }
      return { m, ll, arc: { type: "LineString", coordinates: [HOME.ll, ll] }, arcPath, g, label, x: 0, y: 0, visible: false };
    });

    // Freetown star
    const home = el("g", { class: "g-home" }, dotsG);
    el("circle", { r: 8, class: "pulse" }, home);
    const star: string[] = [];
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 ? 3.6 : 8.5;
      star.push(`${(Math.cos(a) * rr).toFixed(2)},${(Math.sin(a) * rr).toFixed(2)}`);
    }
    el("polygon", { points: star.join(" "), class: "core" }, home);
    const homeLabel = el("text", { x: 0, y: 22, "text-anchor": "middle", class: "g-lbl home" }, home);

    // Comets travelling along live arcs
    const comets = nodes
      .filter((n) => n.m.live)
      .map((n, i) => ({ interp: geoInterpolate(HOME.ll, n.ll), off: i * 0.47, c: el("circle", { r: 3.4, class: "g-comet" }, fxG) }));

    // ---- state ----
    let cur: DotNode | null = null;
    let drag: { x: number; y: number; r: [number, number, number]; moved: boolean; id: number } | null = null;
    let hover = false;
    let fly: { a: number[]; b: number[]; t0: number; d: number; cb?: () => void } | null = null;
    let last = 0;
    let raf = 0;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    const isVisible = (ll: [number, number]) => geoDistance(ll, [-rot[0], -rot[1]]) < 1.52;

    function placePop() {
      if (!cur) return;
      if (!cur.visible) {
        closePop();
        return;
      }
      const dock = wrap.clientWidth < 480;
      pop.classList.toggle("dock", dock);
      if (!dock) {
        pop.style.left = `${cur.x / 6}%`;
        pop.style.top = `${cur.y / 6}%`;
      }
    }

    function draw(now: number) {
      proj.rotate(rot);
      gGrat.setAttribute("d", path(graticule) || "");
      gLand.setAttribute("d", path(GEO.land) || "");
      gBord.setAttribute("d", path(GEO.borders) || "");
      gSL.setAttribute("d", path(GEO.sl) || "");
      for (const n of nodes) {
        n.arcPath.setAttribute("d", path(n.arc) || "");
        n.visible = isVisible(n.ll);
        if (n.visible) {
          const p = proj(n.ll)!;
          n.x = p[0];
          n.y = p[1];
          n.g.setAttribute("transform", `translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);
          n.g.style.display = "";
        } else n.g.style.display = "none";
      }
      if (isVisible(HOME.ll)) {
        const hp = proj(HOME.ll)!;
        home.setAttribute("transform", `translate(${hp[0].toFixed(1)},${hp[1].toFixed(1)})`);
        home.style.display = "";
      } else home.style.display = "none";
      for (const c of comets) {
        const k = (now / 2600 + c.off) % 1;
        const ll = c.interp(k);
        if (!reduce && isVisible(ll)) {
          const p = proj(ll)!;
          c.c.setAttribute("cx", p[0].toFixed(1));
          c.c.setAttribute("cy", p[1].toFixed(1));
          c.c.style.opacity = Math.sin(k * Math.PI).toFixed(2);
        } else c.c.style.opacity = "0";
      }
      placePop();
    }

    function tick(now: number) {
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      if (fly) {
        const k = Math.min(1, (now - fly.t0) / fly.d);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        rot[0] = fly.a[0] + (fly.b[0] - fly.a[0]) * e;
        rot[1] = fly.a[1] + (fly.b[1] - fly.a[1]) * e;
        if (k >= 1) {
          const cb = fly.cb;
          fly = null;
          cb?.();
        }
      } else if (!drag && !hover && !cur && !reduce) rot[0] += dt * 0.0065;
      draw(now);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    // ---- interaction ----
    function toViewBox(e: PointerEvent): [number, number] {
      const r = svg.getBoundingClientRect();
      return [((e.clientX - r.left) * 600) / r.width, ((e.clientY - r.top) * 600) / r.height];
    }
    function hit(p: [number, number]) {
      let best: DotNode | null = null;
      let bd = 24 * 24;
      for (const n of nodes) {
        if (!n.visible) continue;
        const dx = n.x - p[0];
        const dy = n.y - p[1];
        const d = dx * dx + dy * dy;
        if (d < bd) {
          bd = d;
          best = n;
        }
      }
      return best;
    }
    function showTip(n: DotNode) {
      const small = document.createElement("small");
      small.textContent = localName(n.m.country, langRef.current);
      tip.replaceChildren(localName(n.m.city, langRef.current), small);
      tip.dir = document.documentElement.dir;
      tip.style.left = `${n.x / 6}%`;
      tip.style.top = `${n.y / 6}%`;
      tip.hidden = false;
    }

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, r: [rot[0], rot[1], rot[2]], moved: false, id: e.pointerId };
      fly = null;
    };
    const onMove = (e: PointerEvent) => {
      if (drag) {
        const dx = e.clientX - drag.x;
        const dy = e.clientY - drag.y;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 5) {
          drag.moved = true;
          try {
            svg.setPointerCapture(drag.id);
          } catch {
            /* pointer already released */
          }
          svg.classList.add("dragging");
          tip.hidden = true;
        }
        if (drag.moved) {
          const s = 200 / svg.getBoundingClientRect().width;
          rot[0] = drag.r[0] + dx * s;
          rot[1] = Math.max(-70, Math.min(70, drag.r[1] - dy * s));
        }
        return;
      }
      const n = hit(toViewBox(e));
      if (n) {
        showTip(n);
        svg.style.cursor = "pointer";
      } else {
        tip.hidden = true;
        svg.style.cursor = "";
      }
    };
    const endDrag = (e: PointerEvent, cancel: boolean) => {
      const d = drag;
      drag = null;
      svg.classList.remove("dragging");
      if (!d || cancel || d.moved) return;
      const n = hit(toViewBox(e));
      if (n) select(n.m);
      else if (cur) closePop();
    };
    const onUp = (e: PointerEvent) => endDrag(e, false);
    const onCancel = (e: PointerEvent) => endDrag(e, true);
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const onLeave = () => {
      hover = false;
      tip.hidden = true;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePop();
    };
    svg.addEventListener("pointerdown", onDown);
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerup", onUp);
    svg.addEventListener("pointercancel", onCancel);
    svg.addEventListener("pointerenter", onEnter);
    svg.addEventListener("pointerleave", onLeave);
    document.addEventListener("keydown", onKey);

    // ---- selection ----
    function flyTo(m: Mission, cb: () => void) {
      const a = [rot[0], rot[1]];
      const b = [-m.lon, Math.max(-55, Math.min(55, -(m.lat - 15)))];
      while (b[0] - a[0] > 180) b[0] -= 360;
      while (b[0] - a[0] < -180) b[0] += 360;
      const dist = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
      fly = { a, b, t0: performance.now(), d: reduce ? 1 : Math.max(600, Math.min(1700, dist * 10)), cb };
    }
    function burst(n: DotNode) {
      if (reduce) return;
      for (const cls of ["b1", "b2", "b3"]) {
        const e = el("circle", { cx: n.x, cy: n.y, r: 10, class: "burst " + cls }, fxG);
        later(() => e.remove(), 1300);
      }
    }
    function openPop(n: DotNode) {
      cur = n;
      for (const x of nodes) x.g.classList.toggle("sel", x === n);
      placePop(); // position before React reveals it
      setOpen(n.m);
      setPopAnim((a) => a + 1);
    }
    function closePop() {
      if (cur) cur.g.classList.remove("sel");
      cur = null;
      setOpen(null);
    }
    function select(m: Mission) {
      const n = nodes.find((x) => x.m.id === m.id);
      if (!n) return;
      closePop();
      tip.hidden = true;
      flyTo(m, () => {
        openPop(n);
        burst(n);
      });
    }

    engineRef.current = {
      select,
      closePop,
      focus(m) {
        wrap.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        later(() => select(m), reduce ? 0 : 450);
      },
      surprise() {
        const pool = MISSIONS.filter((x) => x.id !== cur?.m.id);
        select(pool[Math.floor(Math.random() * pool.length)]);
      },
      setLabels(l) {
        for (const n of nodes) if (n.label) n.label.textContent = localName(n.m.city, l);
        homeLabel.textContent = localName(HOME.name, l);
      },
    };
    engineRef.current.setLabels(langRef.current);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((id) => clearTimeout(id));
      svg.removeEventListener("pointerdown", onDown);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerup", onUp);
      svg.removeEventListener("pointercancel", onCancel);
      svg.removeEventListener("pointerenter", onEnter);
      svg.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("keydown", onKey);
      svg.replaceChildren();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    langRef.current = lang;
    engineRef.current?.setLabels(lang);
  }, [lang]);

  useImperativeHandle(
    ref,
    () => ({
      select: (m) => engineRef.current?.select(m),
      focus: (m) => engineRef.current?.focus(m),
      surprise: () => engineRef.current?.surprise(),
    }),
    [],
  );

  const km = open ? DISTANCE_KM[open.id].toLocaleString(LOCALES[lang]) : "";

  return (
    <div className="gw" ref={wrapRef}>
      {/* Children are drawn imperatively in the effect above; React never renders into this svg. */}
      <svg id="globe" ref={svgRef} viewBox="0 0 600 600" role="img" aria-label={t("hint")} />
      <div className="tip" ref={tipRef} hidden />
      <div className="pop show" ref={popRef} hidden={!open} dir={isRtl(lang) ? "rtl" : "ltr"}>
        {open && (
          <div className="pc" key={popAnim}>
            <button type="button" className="x" aria-label={t("close")} onClick={() => engineRef.current?.closePop()}>
              ×
            </button>
            <div className="pflag">
              <i />
              <i />
              <i />
            </div>
            <div className="pb">
              <div className="mt">
                <span className={`badge ${open.live ? "live" : "soon"}`}>{t(open.live ? "b_on" : "b_soon")}</span>
                <span className="type">{t("t_" + open.type)}</span>
              </div>
              <h3>{localName(open.city, lang)}</h3>
              <p className="cty">{localName(open.country, lang)}</p>
              {open.note && <p className="note">{t(open.note)}</p>}
              <p className="km">{t("km").replace("{n}", km)}</p>
              <div className="pa">
                {open.live && open.url ? (
                  <MissionLink className="go" url={open.url}>
                    {t("visit")} <span className="arr" aria-hidden="true">→</span>
                  </MissionLink>
                ) : (
                  <span className="soon-line">{t("soonl")}</span>
                )}
                <button
                  type="button"
                  className="plist"
                  onClick={() => {
                    const m = open;
                    engineRef.current?.closePop();
                    onShowInList(m);
                  }}
                >
                  {t("list")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
