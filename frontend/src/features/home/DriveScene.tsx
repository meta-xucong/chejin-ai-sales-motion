import { useContext, useEffect, useRef, useState } from "react";
import { Icon } from "../../shared/ui/Symbol";
import { MotionContext } from "../../shared/ui/Motion";

// The lanes are anchored to the horizon and reflection of velocity.webp.
// Keep the paint layer local to the photograph and never put a streak over a control.
export function DriveScene() {
  const active = useContext(MotionContext);
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [boost, setBoost] = useState(false);
  const speed = useRef(1);
  const timeout = useRef<number | undefined>(undefined);

  function accelerate() {
    if (!active) return;
    clearTimeout(timeout.current);
    setBoost(true);
    timeout.current = window.setTimeout(() => setBoost(false), 1600);
  }

  useEffect(() => {
    speed.current = boost ? 4.6 : 1;
    return () => { if (boost) clearTimeout(timeout.current); };
  }, [boost]);

  useEffect(() => {
    const layer = canvas.current;
    const host = scene.current;
    if (!active || !layer || !host || !window.ResizeObserver || !window.IntersectionObserver) return;
    const ctx = layer.getContext("2d");
    if (!ctx) return;
    let width = 0, height = 0, phase = 0, momentum = 1;
    let raf = 0, last = 0, visible = true;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      width = layer.clientWidth;
      height = layer.clientHeight;
      layer.width = Math.round(width * ratio);
      layer.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    });
    resize.observe(layer);

    // Short, dim flecks on the wet road alternate with longer, brighter reflections.
    const trails = Array.from({ length: 72 }, (_, i) => {
      const road = i > 16;
      const depth = ((i * 83) % 107) / 107;
      return {
        road, seed: i * .618, y: road ? .766 + depth * .197 : .286 + depth * .204,
        dx: .26 + ((i * 19) % 17) / 42 + depth * .39,
        size: (i % 7 === 0 ? .19 : .008 + depth * .07),
        light: i % 3 === 0 ? "237,251,255" : "201,255,44",
        alpha: (road ? .14 : .38) + (i % 4) * .08,
      };
    });

    const render = (t: number) => {
      raf = requestAnimationFrame(render);
      if (t - last < 1000 / 52) return;
      const dt = Math.min(.05, (t - last) / 1000);
      last = t;
      momentum += (speed.current - momentum) * Math.min(1, dt * 6);
      phase += dt * momentum;
      ctx.clearRect(0, 0, width, height);
      for (const line of trails) {
        const x = ((line.seed + phase * line.dx) % 1) * 1.28 - .08;
        const len = line.size * (1 + .22 * momentum);
        if (!line.road && x > .15 && x - len < .824) continue;
        const y = line.y + (line.road ? (.55 - x) * .13 : (x - .5) * .023);
        const tail = (x - len) * width;
        const pen = ctx.createLinearGradient(tail, 0, x * width, 0);
        pen.addColorStop(0, "rgba(" + line.light + ",0)");
        pen.addColorStop(.86, "rgba(" + line.light + "," + Math.min(.97, line.alpha * (.78 + momentum * .14)) + ")");
        pen.addColorStop(1, "rgba(" + line.light + ",0)");
        ctx.strokeStyle = pen;
        ctx.lineWidth = line.size > .13 ? 1.55 : .82;
        ctx.beginPath();
        ctx.moveTo(tail, (y + (line.road ? .13 : -.023) * len) * height);
        ctx.lineTo(x * width, y * height);
        ctx.stroke();
      }
    };

    function resume() {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible) raf = requestAnimationFrame(render);
    }
    const aim = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      host.style.setProperty("--pan", (event.clientX - box.left) / box.width * 10 - 5 + "px");
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    observer.observe(host);
    host.addEventListener("pointermove", aim);
    document.addEventListener("visibilitychange", resume);
    resume();
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
      host.removeEventListener("pointermove", aim);
      host.style.removeProperty("--pan");
    };
  }, [active]);

  return (
    <div className={"drive" + (active && boost ? " boost" : "")} ref={scene}>
      <div className="drive-art" aria-hidden="true">
        <img src="/velocity.webp" alt="" draggable={false} fetchPriority="high" />
        {active && <><canvas ref={canvas} /><div className="headlight" /><div className="streak" /></>}
      </div>
      {active && <button type="button" className="turbo" title="加速光轨" aria-label="加速光轨"
        onPointerDown={accelerate} onClick={accelerate}>
        <svg className="tachometer" viewBox="0 0 108 108" aria-hidden="true">
          <circle cx="54" cy="54" r="47" pathLength="100" strokeDasharray="78 100" />
          <circle cx="54" cy="54" r="47" pathLength="100" className="speed-arc" />
          <circle cx="54" cy="54" r="39" pathLength="100" strokeDasharray=".4 1.6" />
        </svg>
        <Icon name="speed" size={17} /><span>{boost ? "加速中" : "加速"}</span>
      </button>}
    </div>
  );
}
