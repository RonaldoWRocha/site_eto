"use client";

import { RefObject, useEffect, useId, useRef } from "react";

/** The circuit owns both the light and the movement of its connected sections. */
export function ScrollCircuit({ container }: { container: RefObject<HTMLElement | null> }) {
  const svg = useRef<SVGSVGElement>(null);
  const circuitId = useId();

  useEffect(() => {
    const root = container.current;
    const drawing = svg.current;
    if (!root || !drawing) return;

    const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > .flow-section"));
    const namespace = "http://www.w3.org/2000/svg";
    const definitions = drawing.querySelector("defs")!;
    const layer = drawing.querySelector("g")!;
    const segments = sections.map((_, index) => {
      const gradient = document.createElementNS(namespace, "linearGradient");
      gradient.id = `${circuitId}-connection-${index}`;
      gradient.setAttribute("gradientUnits", "userSpaceOnUse");
      gradient.setAttribute("x1", "0");
      gradient.setAttribute("x2", "0");
      ["#8b45ff", "#315bff", "#35d8ef"].forEach((color, index) => {
        const stop = document.createElementNS(namespace, "stop");
        stop.setAttribute("offset", String(index / 2));
        stop.setAttribute("stop-color", color);
        gradient.appendChild(stop);
      });
      definitions.appendChild(gradient);
      const paths = ["circuit-base", "circuit-glow", "circuit-light"].map(className => {
        const path = document.createElementNS(namespace, "path");
        path.setAttribute("class", className);
        path.style.stroke = `url(#${gradient.id})`;
        path.setAttribute("pathLength", "1");
        layer.appendChild(path);
        return path;
      });
      return { gradient, paths, geometry: "", samples: [] as { x: number; y: number; length: number }[], total: 1, drawn: -1 };
    });
    const tip = drawing.querySelector<SVGCircleElement>(".circuit-tip")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lanes = [.48, .44, .49, .44, .40, .43, .48];
    const mobileLanes = [.58, .38, .60, .40, .60, .40, .58];
    const markers = sections.map(section => section.querySelector(".flow-marker"));
    const previousState = sections.map(() => "");
    let mobile = false;
    let layout: { top: number; height: number; x: number }[] = [];
    const started: (number | null)[] = sections.map((_, i) => i === 0 ? -Infinity : null);
    const elapsedBySection = sections.map((_, i) => i === 0 ? Infinity : -1);
    let previousReach: number | null = null;
    let retreating = false;
    let frame = 0;

    const measure = () => {
      mobile = root.clientWidth <= 760;
      layout = sections.map((section, i) => ({
        top: section.offsetTop,
        height: section.offsetHeight,
        x: section.offsetLeft + section.offsetWidth * (mobile ? mobileLanes[i] : lanes[i]),
      }));
      drawing.setAttribute("width", String(root.clientWidth));
      drawing.setAttribute("height", String(root.offsetHeight));
      sections.forEach((section, i) => {
        // Absolute sockets use the padding box; SVG coordinates use the outer box.
        const border = getComputedStyle(section);
        section.style.setProperty("--socket-x", `${layout[i].x - section.offsetLeft - section.clientLeft}px`);
        section.style.setProperty("--socket-top", `${-section.clientTop}px`);
        section.style.setProperty("--socket-bottom", `${-parseFloat(border.borderBottomWidth)}px`);
      });
      schedule();
    };

    const paint = () => {
      frame = 0;
      const now = performance.now();
      const rootTop = root.getBoundingClientRect().top;
      const reach = window.innerHeight * .76 - rootTop;
      const distance = mobile ? 76 : 116;
      if (previousReach !== null && Math.abs(reach - previousReach) > .5) {
        retreating = reach < previousReach;
      }
      previousReach = reach;
      let animating = false;
      let active = -1;
      const points = layout.map((item, i) => {
        // Charge the gap, latch onto the socket, then reel in the panel.
        // The short sequence keeps running when the visitor pauses scrolling.
        const previousDone = i === 0 || (started[i - 1] !== null && now - started[i - 1]! >= 1120);
        if (reduced.matches || i === 0 || item.top + rootTop < 100) started[i] = -Infinity;
        else if (retreating) {
          // Undo the same charge and pull as the section falls below the scroll frontier.
          // Keep its timeline frozen when upward scrolling pauses.
          const reverseProgress = Math.max(0, Math.min(1, (reach - (item.top - 100)) / 180));
          const reversedElapsed = Math.min(elapsedBySection[i], reverseProgress * 1120);
          started[i] = reversedElapsed <= 0 ? null : now - reversedElapsed;
        } else if (started[i] === null && previousDone && reach >= item.top - 100) started[i] = now;
        const elapsed = started[i] === null ? -1 : now - started[i]!;
        elapsedBySection[i] = elapsed;
        const progress = Math.max(0, Math.min(1, (elapsed - 470) / 650));
        const pull = distance * (1 - progress) ** 3;
        if (elapsed >= 0 && elapsed < 1120) { animating = !retreating; active = i; }
        const section = sections[i];
        const state = `${pull.toFixed(2)}:${elapsed >= 350}:${progress === 1}:${elapsed >= 1120 && reach >= item.top + item.height}`;
        if (state !== previousState[i]) {
        previousState[i] = state;
        section.style.setProperty("--section-pull", `${pull.toFixed(2)}px`);
        section.style.setProperty("--section-blur", `${((mobile ? 2 : 4) * (1 - progress) ** 2).toFixed(2)}px`);
        section.classList.toggle("flow-connected", elapsed >= 350);
        section.classList.toggle("flow-settled", progress === 1);
        section.classList.toggle("flow-pulling", elapsed >= 350 && elapsed < 1120);
        section.classList.toggle("flow-output-connected", elapsed >= 1120 && reach >= item.top + item.height);
        markers[i]?.classList.toggle("is-powered", elapsed >= 350);
        }
        return { ...item, top: item.top + pull };
      });
      if (!points.length) return;

      let lightReach = reach;
      if (active > 0) {
        const elapsed = now - started[active]!;
        const previous = points[active - 1];
        const departure = previous.top + previous.height;
        const arrival = points[active].top;
        const charge = Math.min(1, elapsed / 350);
        // Once latched, the bright tip stays attached to the moving panel.
        lightReach = departure + (arrival - departure) * charge;
      } else {
        const waiting = started.findIndex(value => value === null);
        if (waiting > 0) lightReach = Math.min(lightReach, points[waiting - 1].top + points[waiting - 1].height);
      }
      tip.style.opacity = "0";
      points.forEach((point, index) => {
        const previous = points[index - 1];
        const startY = previous ? previous.top + previous.height : 76;
        const startX = previous ? previous.x : point.x;
        const endY = Math.max(startY + 1, point.top);
        const middle = (startY + endY) / 2;
        const segment = segments[index];
        const { gradient, paths } = segment;
        // Each independent curve owns its full purple-to-cyan range.
        const d = `M ${startX} ${startY} C ${startX} ${middle}, ${point.x} ${middle}, ${point.x} ${endY}`;
        if (segment.geometry !== d) {
        segment.geometry = d;
        gradient.setAttribute("y1", String(startY));
        gradient.setAttribute("y2", String(endY));
        paths.forEach(path => path.setAttribute("d", d));
        // Sample the cubic in JS once per geometry change; no synchronous SVG reads.
        segment.samples = [];
        let length = 0;
        for (let sample = 0; sample <= 32; sample++) {
          const t = sample / 32, u = 1 - t;
          const x = u*u*u*startX + 3*u*u*t*startX + 3*u*t*t*point.x + t*t*t*point.x;
          const y = u*u*u*startY + 3*u*u*t*middle + 3*u*t*t*middle + t*t*t*endY;
          const last = segment.samples[sample - 1];
          if (last) length += Math.hypot(x - last.x, y - last.y);
          segment.samples.push({ x, y, length });
        }
        segment.total = Math.max(1, length);
        }
        let drawn = lightReach >= endY ? 1 : 0;
        let head = segment.samples[0];
        if (lightReach >= startY && lightReach <= endY) {
          for (let sample = 1; sample < segment.samples.length; sample++) {
            const next = segment.samples[sample], previous = segment.samples[sample - 1];
            if (next.y < lightReach) continue;
            const ratio = (lightReach - previous.y) / Math.max(.001, next.y - previous.y);
            head = { x: previous.x + (next.x - previous.x) * ratio, y: lightReach, length: previous.length + (next.length - previous.length) * ratio };
            drawn = head.length / segment.total;
            break;
          }
        }
        if (segment.drawn !== drawn) {
        segment.drawn = drawn;
        for (const path of paths.slice(1)) {
          path.style.strokeDasharray = "1";
          path.style.strokeDashoffset = `${1 - drawn}`;
        }
        }
        if (lightReach >= startY && lightReach <= endY) {
          tip.setAttribute("cx", String(head.x));
          tip.setAttribute("cy", String(head.y));
          tip.style.opacity = "1";
        }
      });
      if (animating && !document.hidden) frame = requestAnimationFrame(paint);
    };
    const schedule = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(measure);
    sections.forEach(section => observer.observe(section));
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    root.classList.add("circuit-ready");
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      root.classList.remove("circuit-ready");
      segments.forEach(({ gradient, paths }) => { gradient.remove(); paths.forEach(path => path.remove()); });
      sections.forEach(section => {
        section.style.removeProperty("--section-pull");
        section.style.removeProperty("--section-blur");
        section.style.removeProperty("--socket-x");
        section.style.removeProperty("--socket-top");
        section.style.removeProperty("--socket-bottom");
      });
    };
  }, [container, circuitId]);

  return <svg ref={svg} className="page-circuit" aria-hidden="true">
    <defs>
      <filter id="neon-bloom" filterUnits="userSpaceOnUse" x="-50" y="-50"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <g/>
    <circle className="circuit-tip" r="4"/>
  </svg>;
}
