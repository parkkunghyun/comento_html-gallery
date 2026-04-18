import { unstable_cache } from "next/cache";

import { fetchExamplesFromSheet, hasSheetsCredentials } from "@/lib/google-sheets";
import type { HtmlExample } from "@/types/html-example";

export type { HtmlExample } from "@/types/html-example";

export const staticExamples: HtmlExample[] = [
  {
    id: "pricing-table",
    title: "Pricing Table",
    description: "3가지 요금제를 비교하는 반응형 가격표 섹션",
    tags: ["layout", "cards", "responsive"],
    prompt:
      "Create a clean, modern pricing table in HTML/CSS with three plans (Starter, Pro, Team). Include a highlighted middle plan, feature list with check icons, and responsive layout. Use a soft gray background and a primary accent color.",
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pricing</title>
    <style>
      :root {
        --bg: #0b1220;
        --card: rgba(255, 255, 255, 0.06);
        --card2: rgba(255, 255, 255, 0.08);
        --text: #e8eefc;
        --muted: rgba(232, 238, 252, 0.72);
        --accent: #7c3aed;
        --ring: rgba(124, 58, 237, 0.35);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
        background: radial-gradient(1200px 600px at 20% 0%, rgba(124,58,237,0.35), transparent 55%),
                    radial-gradient(900px 500px at 80% 10%, rgba(59,130,246,0.22), transparent 55%),
                    var(--bg);
        color: var(--text);
      }
      .wrap { max-width: 980px; margin: 0 auto; padding: 44px 18px; }
      h1 { margin: 0 0 10px; font-size: 34px; letter-spacing: -0.02em; }
      p.lead { margin: 0 0 28px; color: var(--muted); max-width: 60ch; line-height: 1.5; }
      .grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }
      .card {
        position: relative;
        padding: 18px;
        border-radius: 18px;
        background: linear-gradient(180deg, var(--card2), var(--card));
        border: 1px solid rgba(255,255,255,0.10);
        box-shadow: 0 16px 40px rgba(0,0,0,0.35);
        overflow: hidden;
      }
      .card.featured {
        outline: 2px solid var(--ring);
        border-color: rgba(124,58,237,0.45);
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        border-radius: 999px;
        background: rgba(124,58,237,0.18);
        color: rgba(232,238,252,0.92);
        font-weight: 600;
        font-size: 12px;
      }
      .plan { margin-top: 14px; display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
      .plan h2 { margin: 0; font-size: 18px; letter-spacing: -0.01em; }
      .price { font-size: 30px; font-weight: 700; letter-spacing: -0.02em; }
      .sub { color: var(--muted); font-size: 12px; margin-top: 2px; }
      ul { margin: 14px 0 0; padding: 0; list-style: none; display: grid; gap: 10px; }
      li { display: flex; gap: 10px; align-items: flex-start; color: rgba(232,238,252,0.84); line-height: 1.35; }
      .check {
        width: 18px; height: 18px; border-radius: 6px;
        background: rgba(16,185,129,0.16);
        border: 1px solid rgba(16,185,129,0.35);
        display: grid; place-items: center;
        flex: 0 0 auto;
      }
      .check:before {
        content: "";
        width: 8px; height: 5px;
        border-left: 2px solid #34d399;
        border-bottom: 2px solid #34d399;
        transform: rotate(-45deg);
        margin-top: -1px;
      }
      .btn {
        margin-top: 16px;
        width: 100%;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.14);
        background: rgba(255,255,255,0.08);
        color: var(--text);
        font-weight: 650;
        cursor: pointer;
        transition: transform 0.15s ease, background 0.15s ease;
      }
      .btn.primary {
        background: linear-gradient(135deg, rgba(124,58,237,0.95), rgba(99,102,241,0.85));
        border-color: rgba(124,58,237,0.55);
      }
      .btn:hover { transform: translateY(-1px); background: rgba(255,255,255,0.10); }
      .btn.primary:hover { background: linear-gradient(135deg, rgba(124,58,237,1), rgba(99,102,241,0.92)); }
      @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
    </style>
  </head>
  <body>
    <div class="wrap">
      <h1>Simple pricing, for everyone</h1>
      <p class="lead">Pick a plan that fits your needs. Upgrade, downgrade, or cancel anytime.</p>
      <div class="grid">
        <div class="card">
          <span class="badge">Starter</span>
          <div class="plan">
            <h2>Starter</h2>
            <div>
              <div class="price">$9</div>
              <div class="sub">per month</div>
            </div>
          </div>
          <ul>
            <li><span class="check"></span> 3 projects</li>
            <li><span class="check"></span> Basic analytics</li>
            <li><span class="check"></span> Community support</li>
          </ul>
          <button class="btn">Choose Starter</button>
        </div>
        <div class="card featured">
          <span class="badge">Most popular</span>
          <div class="plan">
            <h2>Pro</h2>
            <div>
              <div class="price">$19</div>
              <div class="sub">per month</div>
            </div>
          </div>
          <ul>
            <li><span class="check"></span> Unlimited projects</li>
            <li><span class="check"></span> Advanced analytics</li>
            <li><span class="check"></span> Priority support</li>
          </ul>
          <button class="btn primary">Choose Pro</button>
        </div>
        <div class="card">
          <span class="badge">Team</span>
          <div class="plan">
            <h2>Team</h2>
            <div>
              <div class="price">$39</div>
              <div class="sub">per month</div>
            </div>
          </div>
          <ul>
            <li><span class="check"></span> Shared workspaces</li>
            <li><span class="check"></span> SSO / SAML</li>
            <li><span class="check"></span> Dedicated success</li>
          </ul>
          <button class="btn">Choose Team</button>
        </div>
      </div>
    </div>
  </body>
</html>`,
  },
  {
    id: "login-card",
    title: "Login Card",
    description: "이메일/비밀번호 로그인 카드 + 소셜 버튼",
    tags: ["form", "auth", "card"],
    prompt:
      "Design a modern login card in HTML/CSS with email/password fields, a primary login button, and two social login buttons. Include subtle shadows, rounded corners, and good spacing. Make it responsive and centered.",
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Login</title>
    <style>
      :root {
        --bg: #0b0b0f;
        --card: rgba(255,255,255,0.06);
        --border: rgba(255,255,255,0.12);
        --text: rgba(255,255,255,0.92);
        --muted: rgba(255,255,255,0.65);
        --accent: #22c55e;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
        background: radial-gradient(800px 500px at 20% 10%, rgba(34,197,94,0.18), transparent 60%),
                    radial-gradient(700px 500px at 85% 30%, rgba(59,130,246,0.14), transparent 55%),
                    var(--bg);
        color: var(--text);
        padding: 20px;
      }
      .card {
        width: min(420px, 100%);
        background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04));
        border: 1px solid var(--border);
        border-radius: 18px;
        box-shadow: 0 24px 60px rgba(0,0,0,0.55);
        padding: 18px;
      }
      h1 { margin: 6px 0 6px; font-size: 22px; letter-spacing: -0.01em; }
      p { margin: 0 0 14px; color: var(--muted); line-height: 1.5; font-size: 14px; }
      .row { display: grid; gap: 10px; margin-top: 10px; }
      label { font-size: 12px; color: rgba(255,255,255,0.78); }
      input {
        width: 100%;
        padding: 11px 12px;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.14);
        background: rgba(0,0,0,0.22);
        color: var(--text);
        outline: none;
      }
      input:focus { border-color: rgba(34,197,94,0.55); box-shadow: 0 0 0 4px rgba(34,197,94,0.12); }
      .btn {
        width: 100%;
        padding: 11px 12px;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.14);
        background: rgba(255,255,255,0.08);
        color: var(--text);
        cursor: pointer;
        font-weight: 650;
      }
      .btn.primary { background: rgba(34,197,94,0.92); border-color: rgba(34,197,94,0.65); color: #0b0b0f; }
      .btn.primary:hover { filter: brightness(1.03); }
      .social { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
      .divider { display: flex; align-items: center; gap: 10px; margin: 12px 0; color: var(--muted); font-size: 12px; }
      .divider:before, .divider:after { content: ""; height: 1px; flex: 1; background: rgba(255,255,255,0.12); }
      .foot { display: flex; justify-content: space-between; gap: 10px; margin-top: 10px; font-size: 12px; }
      a { color: rgba(255,255,255,0.85); text-decoration: none; }
      a:hover { text-decoration: underline; }
      @media (max-width: 420px) { .social { grid-template-columns: 1fr; } }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Welcome back</h1>
      <p>Sign in to continue. This is a standalone HTML/CSS example.</p>

      <div class="row">
        <div>
          <label>Email</label>
          <input type="email" placeholder="you@example.com" />
        </div>
        <div>
          <label>Password</label>
          <input type="password" placeholder="••••••••" />
        </div>
        <button class="btn primary">Sign in</button>
      </div>

      <div class="divider">or</div>

      <div class="social">
        <button class="btn">Continue with Google</button>
        <button class="btn">Continue with GitHub</button>
      </div>

      <div class="foot">
        <a href="#">Forgot password?</a>
        <a href="#">Create account</a>
      </div>
    </div>
  </body>
</html>`,
  },
  {
    id: "hero-cta",
    title: "Hero + CTA",
    description: "제목/서브텍스트/버튼 2개 + 간단한 배경 글로우",
    tags: ["hero", "cta", "landing"],
    prompt:
      "Create a hero section in HTML/CSS with a large headline, supporting text, two buttons (primary and secondary), and a subtle gradient glow background. Center aligned on mobile and left aligned on desktop.",
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hero</title>
    <style>
      :root {
        --bg: #070a12;
        --text: rgba(255,255,255,0.92);
        --muted: rgba(255,255,255,0.70);
        --accent: #60a5fa;
        --accent2: #a78bfa;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
        background: radial-gradient(900px 600px at 15% 25%, rgba(96,165,250,0.22), transparent 60%),
                    radial-gradient(900px 600px at 85% 20%, rgba(167,139,250,0.18), transparent 60%),
                    var(--bg);
        color: var(--text);
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
      }
      .wrap { max-width: 980px; width: 100%; }
      .panel {
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 22px;
        padding: 28px;
        background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
        box-shadow: 0 30px 80px rgba(0,0,0,0.55);
      }
      h1 { margin: 0 0 10px; font-size: 44px; letter-spacing: -0.03em; line-height: 1.05; }
      p { margin: 0 0 18px; color: var(--muted); max-width: 60ch; line-height: 1.5; font-size: 16px; }
      .btns { display: flex; gap: 10px; flex-wrap: wrap; }
      .btn {
        padding: 10px 14px;
        border-radius: 14px;
        border: 1px solid rgba(255,255,255,0.14);
        background: rgba(255,255,255,0.08);
        color: var(--text);
        font-weight: 650;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .btn.primary {
        background: linear-gradient(135deg, rgba(96,165,250,0.92), rgba(167,139,250,0.88));
        border-color: rgba(96,165,250,0.55);
        color: #0b0f1d;
      }
      .btn:hover { transform: translateY(-1px); }
      @media (min-width: 860px) {
        .panel { padding: 44px; }
        h1 { font-size: 56px; }
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="panel">
        <h1>Build landing pages faster.</h1>
        <p>
          This is a standalone HTML/CSS hero. Copy the code, tweak colors, and ship.
          Designed to look great on both mobile and desktop.
        </p>
        <div class="btns">
          <a class="btn primary" href="#">Get started</a>
          <a class="btn" href="#">View docs</a>
        </div>
      </div>
    </div>
  </body>
</html>`,
  },
];

/** 구글 시트 데이터는 `getExamples()`를 사용하세요. 이 배열은 폴백·호환용입니다. */
export const examples = staticExamples;

async function loadExamples(): Promise<HtmlExample[]> {
  if (!hasSheetsCredentials()) return staticExamples;
  try {
    const fromSheet = await fetchExamplesFromSheet();
    return fromSheet.length ? fromSheet : staticExamples;
  } catch (err) {
    console.error(
      "[gallery] Google Sheets 로드 실패, 정적 예시로 대체합니다.",
      err,
    );
    return staticExamples;
  }
}

export const getExamples = unstable_cache(loadExamples, ["gallery-html-examples"], {
  revalidate: 60,
});

export async function getExampleById(id: string) {
  const all = await getExamples();
  return all.find((e) => e.id === id);
}

