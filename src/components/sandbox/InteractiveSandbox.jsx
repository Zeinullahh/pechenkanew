"use client";
import HomepageText, { useHomepageText } from "@/components/HomepageText";

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  Info,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import CmcView from "./CmcView";
import WebmailView from "./WebmailView";
import ServerSecurityView from "./ServerSecurityView";
import WebSocView from "./WebSocView";
import { createInitialServerState, serverSandboxReducer, createInitialEmailState, createInitialWebState, emailSandboxReducer, webSandboxReducer } from "./sandboxState";
import "./webmail-reference.css";
import "./sandbox.css";

const EMAIL_MODES = [
  { id: "cmc", label: "Email CMC" },
  { id: "webmail", label: "Email Workspace" },
];

export default function InteractiveSandbox({ product = "email" }) {
  const localize = useHomepageText();
  const isServer = product === "server";
  const isWeb = product === "web";
  const [state, dispatch] = useReducer(
    isServer ? serverSandboxReducer : isWeb ? webSandboxReducer : emailSandboxReducer,
    undefined,
    isServer ? () => createInitialServerState(Date.now()) : isWeb ? createInitialWebState : createInitialEmailState,
  );
  const [expanded, setExpanded] = useState(false);
  const browserFrame = useRef(null);
  const viewport = useRef(null);

  useLayoutEffect(() => {
    const frame = browserFrame.current;
    if (!frame) return;
    const fitBrowser = () => frame.style.setProperty("--sandbox-scale", String(frame.clientWidth / 1384));
    fitBrowser();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", fitBrowser);
      return () => window.removeEventListener("resize", fitBrowser);
    }
    const observer = new ResizeObserver(fitBrowser);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [expanded]);

  useEffect(() => {
    if (!state.toast) return;
    const timer = setTimeout(() => dispatch({ type: "DISMISS_TOAST" }), 5500);
    return () => clearTimeout(timer);
  }, [state.toast]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape" && !e.defaultPrevented && !viewport.current?.querySelector('[role="dialog"], [role="alertdialog"]')) setExpanded(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const mode = isServer ? state.server.view : isWeb ? "websoc" : state.mode;

  const sandbox = (
    <section
      className={`silence-sandbox ${expanded ? "sb-expanded" : ""} ${!isWeb && !isServer ? "sb-has-switch" : ""}`}
      aria-label={isServer ? localize("Server Security Sandbox Demo") : isWeb ? localize("Web Security Sandbox Demo") : localize("Email System Sandbox Demo")}
      id={isServer ? "server-security-sandbox" : isWeb ? "web-security-sandbox" : "email-system-sandbox"}
    >
      <div className="sb-introduction">
        <span className="sb-eyebrow">
          <Sparkles size={14} /> <HomepageText fallback="LIVE INTERACTIVE SANDBOX" />
        </span>
        <h3>{isServer ? localize("Server Security Sandbox") : isWeb ? localize("Web Security Sandbox") : localize("Email System Sandbox")}</h3>
        <p>{isServer ? localize("Explore Server Security Console, inspect engine telemetry, test policy rules, and simulate native server enrollment and attacks.") : isWeb
          ? localize("Explore the Web Security CMC, simulate attacks, and inspect WAF traffic telemetry.")
          : localize("Explore Email CMC and Email Workspace. Simulate attacks and inspect email security evidence.")}</p>
      </div>

      {!isWeb && !isServer && (
        <div className="sb-product-switch" role="group" aria-label={localize("Email sandbox view")}>
          <span className="sb-product-slider" style={{ transform: mode === "cmc" ? "translateX(0)" : "translateX(100%)" }} aria-hidden="true" />
          {EMAIL_MODES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={mode === id}
              onClick={() => dispatch({ type: "MODE", mode: id })}>
              {localize(label)}
            </button>
          ))}
        </div>
      )}

      {/* Interactive Application Container */}
      <div className="sb-browser-frame" ref={browserFrame}>
      <div className="sb-browser">
        {/* Sleek App Strip Header */}
        <div className="sb-toolbar-strip">
          <div className="sb-toolbar-left">
            <span className="sb-live-indicator">
              <span className="sb-live-pulse" /> <HomepageText fallback="LIVE SANDBOX" />
            </span>
            <span className="sb-active-label">
              {isServer ? <>{localize("Server Security Console")} · prod-app-01.silenceai.net</> : mode === "cmc"
                ? <>{localize("Email CMC")} · silenceai.net</>
                : mode === "webmail"
                ? <>{localize("Email Workspace")} · Elena Rostova</>
                : <>{localize("Web Security CMC")} · web-soc.silenceai.net</>}
            </span>
          </div>

          {isServer && <div className="sb-product-switch sb-server-view-switch" role="group" aria-label={localize("Server sandbox view")}>
            <span className="sb-product-slider" style={{ transform: mode === "console" ? "translateX(0)" : "translateX(100%)" }} aria-hidden="true" />
            {[{ id: "console", label: localize("Security Console") }, { id: "fleet", label: localize("Servers & Onboarding") }].map(({ id, label }) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => dispatch({ type: "SERVER_SET_VIEW", view: id })}>{label}</button>)}
          </div>}

          <div className="sb-toolbar-actions">
            <button
              type="button"
              className="sb-attack"
              onClick={() => dispatch({ type: "ATTACK" })}
            >
              <Zap size={14} /> <span><HomepageText fallback="Simulate Attack" /></span>
            </button>
            <button
              type="button"
              className="sb-reset"
              onClick={() => dispatch({ type: "RESET" })}
            >
              <RotateCcw size={13} /> <span><HomepageText fallback="Reset Demo" /></span>
            </button>
            <button
              type="button"
              className="sb-icon"
              aria-label={expanded ? localize("Exit expanded demo") : localize("Expand demo")}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>

        {/* Fixed desktop canvas scaled to fit the complete demo in the frame. */}
        <div className="sb-viewport" ref={viewport}>
          <div
            className="sb-scaled-space"
          >
            <div
              className="sb-stage"
              key={state.resetVersion}
            >
              {!isWeb && !isServer && <div
                id="sb-panel-cmc"
                hidden={mode !== "cmc"}
              >
                <CmcView state={state} dispatch={dispatch} />
              </div>}
              {!isWeb && !isServer && <div
                id="sb-panel-webmail"
                hidden={mode !== "webmail"}
              >
                <WebmailView state={state} dispatch={dispatch} />
              </div>}
              {isServer && <div id="sb-panel-server"><ServerSecurityView state={state} dispatch={dispatch} /></div>}
              {isWeb && <div
                id="sb-panel-websoc"
              >
                <WebSocView state={state} dispatch={dispatch} />
              </div>}
            </div>
          </div>
        </div>

        {/* Footer scenario bar */}
        <footer className="sb-scenario-bar">
          <Info size={15} />
          <span>
            <strong><HomepageText fallback="Try it:" /></strong> {isServer ? localize("Switch between Security Console and Servers Fleet, simulate an attack to see CrowdSec auto-block rogue IPs, or customize signed policy.") : isWeb
              ? localize("Simulate an attack to see WAF rate limiting engage, then inspect the globe and telemetry.")
              : localize("Switch between Email CMC and Email Workspace, then simulate an attack and inspect quarantined messages.")}
          </span>
          <span className="sb-scenario-end"><HomepageText fallback="Local demo · resets on reload" /></span>
        </footer>

        {/* Live Toasts */}
        {state.toast && (
          <div
            className={`sb-toast ${state.toast.type}`}
            role="status"
            aria-live="polite"
          >
            {state.toast.type === "critical" ? (
              <Zap size={21} />
            ) : (
              <CheckCircle2 size={21} />
            )}
            <div>
              <strong>{localize(state.toast.title, state.toast.values)}</strong>
              <p>{localize(state.toast.detail, state.toast.values)}</p>
            </div>
            <button
              type="button"
              className="sb-icon"
              aria-label={localize("Dismiss notification")}
              onClick={() => dispatch({ type: "DISMISS_TOAST" })}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
      </div>
    </section>
  );

  return expanded ? createPortal(sandbox, document.body) : sandbox;
}
