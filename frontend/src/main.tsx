import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import { isPreview } from "./shared/preview";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/noto-sans-sc";
import "./styles/global.css";
import "./styles/shell.css";
import "./styles/overview.css";
import "./styles/modules.css";
import "./styles/module-motion.css";
import "./styles/dialog-motion.css";

async function bootstrap() {
  if (import.meta.env.DEV && isPreview) {
    const { installUiAuditApi } = await import("./ui-audit/installUiAuditApi");
    installUiAuditApi();
  }

  createRoot(document.getElementById("root") as HTMLElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void bootstrap();
