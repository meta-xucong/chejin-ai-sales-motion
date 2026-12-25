import { DriveScene } from "./DriveScene";

type Props = {
  activeModule: string | null;
};

export function EmptyWorkspace({ activeModule }: Props) {
  return (
    <div className="empty-workspace">
      <DriveScene />
      <div className="empty-panel">
        <div className="overline" aria-hidden="true">CHEJIN INTELLIGENCE</div>
        <h1 className="reveal">{activeModule ? "该模块正在迁移中" : "请选择左侧模块"}</h1>
        <p className="desktop-guide">从左侧选择需要处理的业务模块。</p>
        <p className="mobile-guide">轻触左上角菜单选择业务模块。</p>
      </div>
    </div>
  );
}
