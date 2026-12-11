import { createSignal, onSettled, Show } from "solid-js";
import { Portal } from "@solidjs/web";

type Point = [number, number];
type DoodlesProps = { getBoard: () => HTMLElement };

export default function Doodles(props: DoodlesProps) {
  const [enabled, setEnabled] = createSignal(false);
  onSettled(() => {
    setEnabled(matchMedia("(hover: hover) and (pointer: fine)").matches);
  });
  return <Show when={enabled()}><DoodleSurface getBoard={props.getBoard} /></Show>;
}

// Mount the canvas only in a browser with a mouse. The portal keeps its coordinates
// relative to the document, outside the positioned header that holds the erase button.
function DoodleSurface(props: DoodlesProps) {
  let canvas!: HTMLCanvasElement;
  let erase!: () => void;

  onSettled(() => {
    const desk = props.getBoard();
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const key = "notebook-doodles";
    const maxPoints = 20000;
    let strokes: Point[][] = [];
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
      const isPoint = (point: unknown): point is Point =>
        Array.isArray(point) && point.length === 2 && point.every(Number.isFinite);
      if (Array.isArray(saved)) {
        strokes = saved.filter((stroke): stroke is Point[] => Array.isArray(stroke) && stroke.every(isPoint));
      }
    } catch {}

    const save = () => {
      let total = strokes.reduce((count, stroke) => count + stroke.length, 0);
      while (total > maxPoints && strokes.length > 1) total -= strokes.shift()!.length;
      try {
        localStorage.setItem(key, JSON.stringify(strokes));
      } catch {}
    };
    const origin = () => {
      const rect = desk.getBoundingClientRect();
      return { x: rect.left + scrollX, y: rect.top + scrollY };
    };
    const trace = (points: Point[], offset: { x: number; y: number }) => {
      ctx.beginPath();
      ctx.moveTo(points[0][0] + offset.x, points[0][1] + offset.y);
      for (let i = 1; i < points.length - 1; i++) {
        const [x, y] = points[i], [nx, ny] = points[i + 1];
        ctx.quadraticCurveTo(x + offset.x, y + offset.y, (x + nx) / 2 + offset.x, (y + ny) / 2 + offset.y);
      }
      const [x, y] = points[points.length - 1];
      ctx.lineTo(x + offset.x, y + offset.y);
      ctx.stroke();
    };
    const shown = () => getComputedStyle(canvas).display !== "none";
    const draw = () => {
      if (!shown()) return;
      const ratio = devicePixelRatio || 1;
      // Exclude the old canvas height so collapsing a job can shrink the page.
      canvas.style.height = "0";
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.scrollHeight;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
      const offset = origin();
      for (const points of strokes) if (points.length > 1) trace(points, offset);
    };
    const blank = (target: EventTarget | null) =>
      target === document.documentElement || target === document.body || target === desk ||
      (target instanceof Element && target.classList.contains("board-stack"));

    let current: Point[] | null = null;
    const finish = () => {
      if (!current) return;
      if (current.length < 2) strokes.pop();
      current = null;
      save();
      draw();
    };
    const events = new AbortController();
    const options = { signal: events.signal };
    window.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || !shown() || !blank(event.target)) return;
      event.preventDefault();
      const offset = origin();
      current = [[Math.round(event.pageX - offset.x), Math.round(event.pageY - offset.y)]];
      strokes.push(current);
    }, options);
    window.addEventListener("pointermove", (event) => {
      if (!current) return;
      if (event.buttons === 0) return finish();
      const offset = origin();
      const point: Point = [Math.round(event.pageX - offset.x), Math.round(event.pageY - offset.y)];
      const [px, py] = current[current.length - 1];
      if (Math.hypot(point[0] - px, point[1] - py) < 2) return;
      current.push(point);
      ctx.beginPath();
      ctx.moveTo(px + offset.x, py + offset.y);
      ctx.lineTo(point[0] + offset.x, point[1] + offset.y);
      ctx.stroke();
    }, options);
    window.addEventListener("pointerup", finish, options);
    window.addEventListener("pointercancel", finish, options);
    erase = () => {
      strokes = [];
      save();
      draw();
    };

    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    });
    observer.observe(document.body);
    return () => {
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  });

  return (
    <>
      <Portal mount={document.body}><canvas class="doodles" ref={canvas} /></Portal>
      <button type="button" class="doodle-erase" onClick={() => erase()}>
        <svg viewBox="0 0 24 24"><path d="M7 21l-4.3-4.3a2 2 0 0 1 0-2.8l9.9-9.9a2 2 0 0 1 2.8 0l5.6 5.6a2 2 0 0 1 0 2.8L13 21" /><path d="M22 21H7M5.5 10.5l8 8" /></svg>Erase doodles
      </button>
    </>
  );
}
