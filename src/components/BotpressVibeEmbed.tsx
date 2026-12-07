import React, { useEffect, useRef, useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { AssistantAvatar } from './AssistantAvatar';

interface VdkEdgeWebchatInstance {
  destroy?: () => void;
}

declare global {
  interface Window {
    VdkEdgeWebchat?: {
      mount: (options: Record<string, unknown>) => VdkEdgeWebchatInstance;
    };
  }
}

interface BotpressVibeEmbedProps {
  botId: string;
  baseUrl: string;
  storageKey?: string;
  pendingPrompt?: string | null;
  onPendingPromptConsumed?: () => void;
}

const scriptLoadCache = new Map<string, Promise<void>>();

function ensureStylesheet(href: string) {
  if (document.querySelector(`link[data-vdk-webchat="${href}"]`)) {
    return;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.dataset.vdkWebchat = href;
  document.head.appendChild(link);
}

function loadWebchatScript(src: string): Promise<void> {
  if (window.VdkEdgeWebchat) {
    return Promise.resolve();
  }

  const cached = scriptLoadCache.get(src);
  if (cached) {
    return cached;
  }

  const promise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-vdk-webchat="${src}"]`
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load Botpress script.')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.dataset.vdkWebchat = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Botpress webchat script.'));
    document.body.appendChild(script);
  });

  scriptLoadCache.set(src, promise);
  return promise;
}

function submitPromptToEmbed(container: HTMLElement, prompt: string): boolean {
  const textarea = container.querySelector<HTMLTextAreaElement>('textarea');
  if (!textarea) return false;

  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    'value'
  )?.set;
  if (setter) {
    setter.call(textarea, prompt);
  } else {
    textarea.value = prompt;
  }
  textarea.dispatchEvent(new Event('input', { bubbles: true }));

  const submitBtn = container.querySelector<HTMLButtonElement>(
    'button[type="submit"], button[aria-label*="Send" i]'
  );
  if (submitBtn && !submitBtn.disabled) {
    submitBtn.click();
    return true;
  }
  return false;
}

export const BotpressVibeEmbed: React.FC<BotpressVibeEmbedProps> = ({
  botId,
  baseUrl,
  storageKey,
  pendingPrompt,
  onPendingPromptConsumed,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let instance: VdkEdgeWebchatInstance | undefined;

    const normalizedBase = baseUrl.replace(/\/+$/, '');
    const cssUrl = `${normalizedBase}/edge/webchat.css`;
    const jsUrl = `${normalizedBase}/edge/webchat.js`;
    const configUrl = `${normalizedBase}/edge/bots/${encodeURIComponent(botId)}/config`;

    setStatus('loading');
    setErrorMsg(null);

    (async () => {
      try {
        ensureStylesheet(cssUrl);
        await loadWebchatScript(jsUrl);

        const res = await fetch(configUrl);
        if (!res.ok) {
          throw new Error(`Unable to load bot config (${res.status}).`);
        }

        const data = (await res.json()) as { webchat?: Record<string, unknown> };
        if (cancelled || !containerRef.current || !window.VdkEdgeWebchat) {
          return;
        }

        containerRef.current.innerHTML = '';
        instance = window.VdkEdgeWebchat.mount({
          ...(data.webchat ?? {}),
          botName: 'Solair',
          avatarUrl: `${window.location.origin}/solair-avatar.svg`,
          botId,
          baseUrl: normalizedBase,
          ...(storageKey ? { storageKey } : {}),
          mode: 'embed',
          target: containerRef.current,
          theme: 'light',
        });

        setStatus('ready');
      } catch (err) {
        if (cancelled) return;
        setStatus('error');
        setErrorMsg(
          err instanceof Error ? err.message : 'Failed to connect to Botpress.'
        );
      }
    })();

    return () => {
      cancelled = true;
      instance?.destroy?.();
    };
  }, [botId, baseUrl, storageKey, reloadKey]);

  useEffect(() => {
    if (status !== 'ready' || !pendingPrompt || !containerRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (containerRef.current && submitPromptToEmbed(containerRef.current, pendingPrompt)) {
        onPendingPromptConsumed?.();
      }
    }, 250);

    return () => window.clearTimeout(timer);
  }, [status, pendingPrompt, onPendingPromptConsumed]);

  return (
    <div className="botpress-vibe-embed relative flex-1 w-full h-full min-h-0 bg-white">
      {status === 'loading' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#F4F8FF]/90 text-[#17243A]">
          <Loader2 className="w-6 h-6 animate-spin text-[#3478E8]" />
          <p className="text-sm font-medium text-[#5E6E85]">
            Connecting to SITS AI Assistant…
          </p>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#F4F8FF]">
          <p className="text-sm font-semibold text-[#17243A]">
            Could not load Botpress Webchat
          </p>
          <p className="text-xs text-[#5E6E85] max-w-sm">{errorMsg}</p>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3478E8] hover:bg-[#1749B5] text-white text-xs font-semibold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      <div ref={containerRef} className="w-full h-full" />

      {status === 'ready' && (
        <div className="pointer-events-none absolute bottom-24 right-5 z-10 hidden sm:block">
          <div className="pointer-events-auto animate-sits-float drop-shadow-[0_10px_20px_rgba(23,73,181,0.18)]">
            <AssistantAvatar size="lg" mood="happy" interactive />
          </div>
        </div>
      )}
    </div>
  );
};
