import { useState } from "react";
import type { ReactNode } from "react";
import { Icon, type SymbolName } from "./Symbol";
import { ModuleTrail } from "./ModuleTrail";

type Props = {
  icon: SymbolName;
  title: string;
  eyebrow: string;
  children?: ReactNode;
};

export function PageHeader({ icon, title, eyebrow, children }: Props) {
  const [wide, setWide] = useState(false);
  return (
    <header className="page-header" data-columns={wide ? "all" : "key"}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1><Icon name={icon} size={24} />{title}</h1>
      </div>
      <ModuleTrail icon={icon} />
      <div className="page-actions">
        <button className="columns-toggle tool" type="button" aria-pressed={wide}
          aria-label={wide ? "切换精简列表" : "切换完整表格"} onClick={() => setWide(!wide)}>
          <Icon name={wide ? "compact" : "table"} size={18} />
        </button>
        {children}
      </div>
    </header>
  );
}
