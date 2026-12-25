import { useState } from "react";
import type { FormEvent } from "react";

import { ApiError } from "../../shared/api/client";
import { login } from "../../shared/api/auth";
import type { AuthSession } from "../../shared/api/auth";
import { DriveScene } from "../home/DriveScene";
import { isPreview } from "../../shared/preview";
import { Brand, Icon } from "../../shared/ui/Symbol";
import { MotionToggle, type useMotionSetting } from "../../shared/ui/Motion";
import { EyeIcon } from "../../shared/ui/Icons";

type Props = {
  motion: ReturnType<typeof useMotionSetting>;
  message: string | null;
  onAuthenticated: (session: AuthSession) => void;
};

export function LoginPage({ message, onAuthenticated, motion }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = Boolean(username.trim() && password && !submitting);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    try {
      const session = await login(username.trim(), password);
      setPassword("");
      setSubmitting(false);
      onAuthenticated(session);
    } catch (requestError) {
      setError(requestError instanceof ApiError && requestError.status === 401
        ? "账号或密码错误"
        : "暂时无法登录，请稍后重试");
      setSubmitting(false);
    }
  }

  return (
    <main className="login-view">
      <header className="login-top"><Brand /><MotionToggle {...motion} /></header>
      <section className="login-stage" aria-label="车金 AI">
        <div className="login-copy">
          <div className="overline">CHEJIN INTELLIGENCE</div>
          <p className="reveal">智驱销售<span>。</span></p>
        </div>
        <DriveScene />
      </section>
      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-heading">
          <h1 id="login-title" className="reveal">登录运营后台</h1>
          <p>{isPreview ? "本地预览，账号和密码均为 demo" : "使用已开通的运营账号登录"}</p>
        </div>

        {error || message ? (
          <div className={`login-alert${message && !error ? " is-session" : ""}`} role="alert">
            {error || message}
          </div>
        ) : null}

        <form className="login-form" noValidate onSubmit={(event) => void handleSubmit(event)}>
          <label>
            <span>账号</span>
            <span className="username-field"><Icon name="user" size={18} />
            <input
              type="text"
              name="username"
              autoComplete="username"
              placeholder="请输入账号"
              value={username}
              disabled={submitting}
              onChange={(event) => { setUsername(event.target.value); setError(null); }}
            />
            </span>
          </label>
          <label>
            <span>密码</span>
            <span className="password-field"><Icon name="lock" size={18} />
              <input
                type={passwordVisible ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="请输入密码"
                value={password}
                disabled={submitting}
                onChange={(event) => { setPassword(event.target.value); setError(null); }}
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={passwordVisible ? "隐藏密码" : "显示密码"}
                aria-pressed={passwordVisible}
                disabled={submitting}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                <EyeIcon />
              </button>
            </span>
          </label>
          <button className="primary-button login-submit" type="submit" disabled={!canSubmit}>
            <span>{submitting ? "登录中" : "登录"}</span>
            {submitting ? <span className="login-spinner" aria-hidden="true" /> : <Icon name="arrow" size={18} />}
          </button>
        </form>
        {isPreview && <a className="demo-login" href="/preview/">直接进入预览 <Icon name="arrow" size={16} /></a>}
      </section>
    </main>
  );
}
