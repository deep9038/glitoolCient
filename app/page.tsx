'use client';

import { useState } from 'react';

function CopyButton({ text, className, children }: { text: string; className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={className}
    >
      {copied ? '✓ Copied' : children}
    </button>
  );
}

const LINES: { text: string; color?: string; bold?: boolean; delay: number }[] = [
  { text: '$ glitool',                                      color: '#3fb950', delay: 0   },
  { text: '',                                                                  delay: 0.5 },
  { text: 'You: the login button stopped working',          color: '#e6edf3', delay: 0.7 },
  { text: '',                                                                  delay: 1.2 },
  { text: '  Routing → debugger',                           color: '#8b949e', delay: 1.4 },
  { text: '  searchCode "login" → LoginForm.tsx',           color: '#58a6ff', delay: 2.0 },
  { text: '  readFile LoginForm.tsx',                       color: '#58a6ff', delay: 2.7 },
  { text: '  Found: token refresh fails silently on 401',   color: '#8b949e', delay: 3.2 },
  { text: '  editFile → fixed token refresh logic',         color: '#3fb950', delay: 3.9 },
  { text: '  Done ✓  · 2.8s',                              color: '#3fb950', bold: true, delay: 4.5 },
];

function TerminalWindow() {
  return (
    <div className="rounded-xl border border-[#30363d] overflow-hidden font-mono text-sm shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-[#30363d]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="mx-auto text-[#8b949e] text-xs">glitool — bash</span>
      </div>
      <div className="bg-[#0d1117] px-5 py-5 min-h-[260px]">
        {LINES.map((l, i) => (
          <div
            key={i}
            style={{
              color: l.color ?? 'transparent',
              fontWeight: l.bold ? 'bold' : 'normal',
              opacity: 0,
              animation: 'appear 0.35s ease forwards',
              animationDelay: `${l.delay}s`,
              lineHeight: '1.7',
              minHeight: '1.7em',
            }}
          >
            {l.text || '\u00A0'}
          </div>
        ))}
        <div
          style={{
            opacity: 0,
            animation: 'appear 0.35s ease forwards',
            animationDelay: '5.2s',
            color: '#3fb950',
            lineHeight: '1.7',
          }}
        >
          {'$ '}
          <span
            style={{
              display: 'inline-block',
              width: '8px',
              height: '1em',
              background: '#3fb950',
              verticalAlign: 'text-bottom',
              animation: 'blink 1s step-end infinite',
              animationDelay: '5.2s',
            }}
          />
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    tag: 'routing',
    title: 'Smart routing',
    body: 'Understands your intent and picks the right agent automatically — no manual mode switching.',
  },
  {
    tag: 'agents',
    title: '8 specialized agents',
    body: 'Planning, debugging, refactoring, git, code review, and more — each expert in its domain.',
  },
  {
    tag: 'byok',
    title: 'Your keys or ours',
    body: "Use Glitool's free tier or bring your own OpenAI key for full control.",
  },
];

const STEPS = [
  { n: '01', title: 'Install', code: 'npm install -g glitool' },
  { n: '02', title: 'Run',     code: 'glitool'                },
  { n: '03', title: 'Chat',    code: 'describe any task'      },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-[#30363d] bg-[#0d1117]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-mono font-bold">glitool</span>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#features" className="text-[#8b949e] hover:text-[#e6edf3] text-sm transition-colors hidden sm:block">
              Features
            </a>
            <a href="#how" className="text-[#8b949e] hover:text-[#e6edf3] text-sm transition-colors hidden sm:block">
              How it works
            </a>
            <CopyButton
              text="npm install -g glitool"
              className="font-mono text-xs px-3 py-1.5 rounded-md border border-[#30363d] bg-[#161b22] hover:border-[#3fb950]/60 hover:text-[#3fb950] text-[#8b949e] transition-colors hidden md:block"
            >
              npm install -g glitool
            </CopyButton>
            <a
              href="/activate"
              className="text-sm px-3 py-1.5 rounded-md bg-[#3fb950] hover:bg-[#4ade80] text-[#0d1117] font-semibold transition-colors"
            >
              Sign in free
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#30363d] bg-[#161b22] text-[#8b949e] text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]" />
              Free to start · no credit card
            </span>
            <h1 className="text-4xl sm:text-5xl font-mono font-bold leading-tight tracking-tight">
              A senior dev{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #bc8cff 0%, #58a6ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                in your terminal
              </span>
              {' '}— free.
            </h1>
            <p className="text-[#8b949e] text-lg leading-relaxed">
              Glitool plans, debugs, refactors, and reviews your code.
              Just describe the problem — the agent handles the rest.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 flex-1">
                <span className="font-mono text-sm text-[#3fb950] flex-1">npm install -g glitool</span>
                <CopyButton
                  text="npm install -g glitool"
                  className="font-mono text-xs px-2 py-1 rounded border border-[#30363d] hover:border-[#58a6ff]/60 text-[#8b949e] hover:text-[#58a6ff] transition-colors flex-shrink-0"
                >
                  copy
                </CopyButton>
              </div>
              <a
                href="/activate"
                className="flex items-center justify-center px-5 py-3 rounded-lg border border-[#58a6ff]/40 text-[#58a6ff] hover:bg-[#58a6ff]/10 transition-colors text-sm font-medium whitespace-nowrap"
              >
                Sign in free →
              </a>
            </div>
          </div>
          <TerminalWindow />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-[#30363d] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-mono font-bold text-2xl text-center mb-14">
            Built to understand your codebase
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.tag}
                className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-4 hover:border-[#58a6ff]/40 transition-colors"
              >
                <span className="font-mono text-xs text-[#8b949e] border border-[#30363d] rounded px-2 py-0.5">
                  {f.tag}
                </span>
                <h3 className="font-mono font-semibold text-[#e6edf3]">{f.title}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-[#30363d] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-mono font-bold text-2xl text-center mb-14">
            Get started in 3 steps
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.n} className="space-y-4">
                <div className="font-mono text-5xl font-bold text-[#30363d]">{s.n}</div>
                <h3 className="font-mono font-semibold text-lg">{s.title}</h3>
                <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2.5 font-mono text-sm text-[#3fb950]">
                  {s.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#8b949e] text-sm">
          <span className="font-mono font-bold text-[#e6edf3]">glitool</span>
          <div className="flex items-center gap-6">
            <a
              href="https://www.npmjs.com/package/glitool"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e6edf3] transition-colors"
            >
              npm
            </a>
            <span>glit.in · {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
