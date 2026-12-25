import { type PointerEvent, type ReactNode, useContext } from "react";
import { Icon, type SymbolName } from "./Symbol";
import { Count, MotionContext } from "./Motion";
import { MetricWave } from "./MetricWave";

type MetricProps = {
  label: string;
  icon: SymbolName;
  value: string | number;
  variant: number;
  hint: ReactNode;
  warning?: boolean;
};

function spotlight(event: PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--x", event.clientX - rect.left + "px");
  target.style.setProperty("--y", event.clientY - rect.top + "px");
}

export function MetricCard({ label, icon, value, variant, hint, warning }: MetricProps) {
  const motion = useContext(MotionContext);
  return (
    <article className="kpi" onPointerMove={motion ? spotlight : undefined}>
      <div className="kpi-heading"><Icon name={icon} size={18} />{label}</div>
      <strong className={warning ? "warning-text" : undefined}><Count value={value} /></strong>
      <p>{hint}</p>
      <MetricWave variant={variant % 4} />
    </article>
  );
}
