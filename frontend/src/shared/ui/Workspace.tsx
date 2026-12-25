import { Fragment, useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { isPreview } from "../preview";
import { Brand, Icon, type SymbolName } from "./Symbol";
import { MotionToggle, type useMotionSetting } from "./Motion";

type Props<K extends SymbolName> = {
  modules: { key: K; label: string }[];
  active: K | null;
  open: (key: K) => void;
  account: ReactNode;
  motion: ReturnType<typeof useMotionSetting>;
  children: ReactNode;
};

// One delegated highlight for every data table. Avoid state updates while moving the pointer.
function lightRow(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
  const row = event.target.closest<HTMLTableRowElement>(":is(.table-card,.management-table-card,.vehicle-table-card) tbody tr");
  if (!row) return;
  const x = Math.round(event.clientX - row.getBoundingClientRect().left);
  row.style.setProperty("--row-x", x + "px");
}

// Compact and mobile state only control the sidebar's presentation.
export function Workspace<K extends SymbolName>({ modules, active, open, account, motion, children }: Props<K>) {
  const [narrow, setNarrow] = useState(false);
  const [menu, setMenu] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const index = modules.findIndex(m => m.key === active);

  useEffect(() => {
    if (!menu) return;
    const media = window.matchMedia("(max-width: 920px)");
    const opener = trigger.current;
    const drawer = nav.current!;
    function onResize() { if (!media.matches) setMenu(false); }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(false);
      if (e.key !== "Tab") return;
      const buttons = drawer.querySelectorAll<HTMLButtonElement>("button:enabled");
      if (document.activeElement === buttons[e.shiftKey ? 0 : buttons.length - 1]) {
        e.preventDefault();
        buttons[e.shiftKey ? buttons.length - 1 : 0].focus();
      }
    }
    (drawer.querySelector<HTMLButtonElement>(".module-item.active") ?? drawer.querySelector<HTMLButtonElement>(".module-item"))?.focus();
    media.addEventListener("change", onResize);
    window.addEventListener("keydown", handleKey);
    return () => {
      media.removeEventListener("change", onResize);
      window.removeEventListener("keydown", handleKey);
      opener?.focus();
    };
  }, [menu]);

  return (
    <main className={`app-shell${narrow ? " compact" : ""}${menu ? " showing" : ""}`}>
      {menu && <div className="shade" onClick={() => setMenu(false)} />}
      <aside className="sidebar" aria-label="运营后台导航" ref={nav}>
        <div className="rail-brand">
          <Brand />
          <button className="tool mobile-tool" aria-label="关闭导航" onClick={() => setMenu(false)}><Icon name="close" /></button>
        </div>
        <nav className="module-nav">
          <div className="moving-tab" aria-hidden="true"
            style={{ opacity: index < 0 ? 0 : 1, transform: `translateY(${Math.max(index, 0) * 50 + (index >= 3 ? 106 : 53)}px)` }} />
          {modules.map((item, i) => (
            <Fragment key={item.key}>
              {(i === 0 || i === 3) && <div className="nav-group"><span>{i === 0 ? "业务管理" : "系统管理"}</span></div>}
              <button type="button" aria-current={active === item.key ? "page" : undefined}
                aria-label={item.label} title={item.label} onClick={() => { setMenu(false); open(item.key); }}
                className={"module-item" + (active === item.key ? " active" : "")}>
                <Icon name={item.key} size={19} /><span>{item.label}</span>
              </button>
            </Fragment>
          ))}
        </nav>
        {account}
      </aside>
      <div className="desk" inert={menu}>
        <header className="topline">
          <button className="tool desktop-tool" onClick={() => setNarrow(v => !v)} title={narrow ? "展开侧栏" : "收起侧栏"}
            aria-label={narrow ? "展开侧栏" : "收起侧栏"}><Icon name="panel" size={19} /></button>
          <button className="tool mobile-tool" ref={trigger} aria-label="打开导航" aria-expanded={menu} onClick={() => setMenu(true)}><Icon name="menu" /></button>
          <div className="crumb">运营后台{active && <Icon name="chevron" size={14} />}</div>
          {active && <strong className="current-page">{modules[index].label}</strong>}
          <div className="tools">
            {isPreview && <span className="local">本地预览</span>}
            <MotionToggle {...motion} />
          </div>
        </header>
        <section className="workspace" onPointerMove={motion.enabled && active ? lightRow : undefined}>
          {children}
        </section>
      </div>
    </main>
  );
}
