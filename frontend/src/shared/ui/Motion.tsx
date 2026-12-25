import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

export const MotionContext = createContext(false);

export function useMotionSetting() {
  const [reduced, setReduced] = useState(() => Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem("chejin.motion") === "off"; }
    catch { return false; }
  });

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    function change() { setReduced(media.matches); }
    media?.addEventListener("change", change);
    return () => media?.removeEventListener("change", change);
  }, []);

  function toggle() {
    setPaused(!paused);
    try { localStorage.setItem("chejin.motion", paused ? "on" : "off"); }
    catch { /* The in-memory preference still works if storage is unavailable. */ }
  }
  return { enabled: !reduced && !paused, reduced, toggle };
}

export function MotionToggle({ toggle, reduced, enabled }: ReturnType<typeof useMotionSetting>) {
  const title = reduced ? "已跟随系统减少动态效果" : enabled ? "关闭动效" : "开启动效";
  return (
    <button className="tool motion-switch" type="button" disabled={reduced}
      onClick={toggle} title={title} aria-label={title} aria-pressed={enabled}>
      <span aria-hidden="true"><i /><i /><i /><i /><i /></span>
    </button>
  );
}

// Keep the final number in the accessibility tree throughout the visual interpolation.
export function Count({ value }: { value: string | number }) {
  const element = useRef<HTMLSpanElement>(null);
  const motion = useContext(MotionContext);
  useLayoutEffect(() => {
    const node = element.current;
    if (!node) return;
    const target = Number(String(value).replaceAll(",", ""));
    if (!motion || !Number.isSafeInteger(target) || target <= 0) {
      node.textContent = String(value);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, now - start) / 780);
      node.textContent = t === 1 ? String(value) : String(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [value, motion]);
  return <><span aria-hidden="true" ref={element} /><span className="sr-only">{value}</span></>;
}
