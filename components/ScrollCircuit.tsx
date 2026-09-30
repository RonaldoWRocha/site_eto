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
      ["#9484ff", "#52c9ac"].forEach((color, offset) => {
        const stop = document.createElementNS(namespace, "stop");
        stop.setAttribute("offset", String(offset));
        stop.setAttribute("stop-color", color);
        gradient.appendChild(stop);
      });
      definitions.appendChild(gradient);
      const paths = ["circuit-base", "circuit-glow", "circuit-light"].map(className => {
        const path = document.createElementNS(namespace, "path");
        path.setAttribute("class", className);
        path.style.stroke = `url(#${gradient.id})`;
        layer.appendChild(path);
        return path;
      });
      return { gradient, paths };
    });
    const tip = drawing.querySelector<SVGCircleElement>(".circuit-tip")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lanes = [.48, .44, .49, .44, .40, .43, .48];
    let layout: { top: number; height: number; x: number }[] = [];
    const started: (number | null)[] = sections.map((_, i) => i === 0 ? -Infinity : null);
    let frame = 0;

    const measure = () => {
      const mobile = root.clientWidth <= 760;
      layout = sections.map((section, i) => ({
        top: section.offsetTop,
        height: section.offsetHeight,
        x: mobile ? section.offsetLeft - 13 : section.offsetLeft + section.offsetWidth * lanes[i],
      }));
      drawing.setAttribute("width", String(root.clientWidth));
      drawing.setAttribute("height", String(root.offsetHeight));
      const bloom = drawing.querySelector("filter")!;
      bloom.setAttribute("width", String(root.clientWidth + 100));
      bloom.setAttribute("height", String(root.offsetHeight + 100));
      paint();
    };

    const paint = () => {
      cancelAnimationFrame(frame);
      const now = performance.now();
      const rootTop = root.getBoundingClientRect().top;
      const reach = window.innerHeight * .76 - rootTop;
      const mobile = root.clientWidth <= 760;
      const distance = mobile ? 76 : 116;
      let animating = false;
      let active = -1;
      const points = layout.map((item, i) => {
        // Charge the gap, latch onto the socket, then reel in the panel.
        // The short sequence keeps running when the visitor pauses scrolling.
        const previousDone = i === 0 || (started[i - 1] !== null && now - started[i - 1]! >= 1120);
        if (reduced.matches || item.top + rootTop < 100) started[i] = -Infinity;
        else if (started[i] === null && previousDone && reach >= item.top - 100) started[i] = now;
        const elapsed = started[i] === null ? -1 : now - started[i]!;
        const progress = Math.max(0, Math.min(1, (elapsed - 470) / 650));
        const pull = distance * (1 - progress) ** 3;
        if (elapsed >= 0 && elapsed < 1120) { animating = true; active = i; }
        const section = sections[i];
        section.style.setProperty("--section-pull", `${pull.toFixed(2)}px`);
        section.style.setProperty("--section-blur", `${((mobile ? 5 : 8) * (1 - progress) ** 2).toFixed(2)}px`);
        section.style.setProperty("--socket-x", `${item.x - section.offsetLeft}px`);
        section.classList.toggle("flow-connected", elapsed >= 350);
        section.classList.toggle("flow-settled", progress === 1);
        section.classList.toggle("flow-pulling", elapsed >= 350 && elapsed < 1120);
        section.classList.toggle("flow-output-connected", elapsed >= 1120 && reach >= item.top + item.height);
        section.querySelector(".flow-marker")?.classList.toggle("is-powered", elapsed >= 350);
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
        const { gradient, paths } = segments[index];
        // Each independent curve owns its full purple-to-green range.
        gradient.setAttribute("y1", String(startY));
        gradient.setAttribute("y2", String(endY));
        const d = `M ${startX} ${startY} C ${startX} ${middle}, ${point.x} ${middle}, ${point.x} ${endY}`;
        paths.forEach(path => path.setAttribute("d", d));
        const light = paths[2];
        const total = light.getTotalLength();
        let low = lightReach >= endY ? total : 0;
        if (lightReach > startY && lightReach < endY) {
          let high = total;
          for (let i = 0; i < 17; i++) {
            const mid = (low + high) / 2;
            if (light.getPointAtLength(mid).y < lightReach) low = mid;
            else high = mid;
          }
        }
        for (const path of paths.slice(1)) {
          path.style.strokeDasharray = `${total}`;
          path.style.strokeDashoffset = `${total - low}`;
        }
        if (lightReach >= startY && lightReach <= endY) {
          const head = light.getPointAtLength(low);
          tip.setAttribute("cx", String(head.x));
          tip.setAttribute("cy", String(head.y));
          tip.style.opacity = "1";
        }
      });
      if (animating) frame = requestAnimationFrame(paint);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(measure);
    sections.forEach(section => observer.observe(section));
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", schedule);
    root.classList.add("circuit-ready");
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", schedule);
      root.classList.remove("circuit-ready");
      segments.forEach(({ gradient, paths }) => { gradient.remove(); paths.forEach(path => path.remove()); });
      sections.forEach(section => {
        section.style.removeProperty("--section-pull");
        section.style.removeProperty("--section-blur");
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
