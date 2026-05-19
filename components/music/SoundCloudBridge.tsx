"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useAudioStore } from "@/store/audio-store";

declare global {
  interface Window {
    SC?: {
      Widget: ((el: HTMLIFrameElement | string) => SCWidget) & {
        Events: SCEvents;
      };
    };
  }
}

type SCEvents = {
  READY: string;
  PLAY: string;
  PAUSE: string;
  FINISH: string;
  PLAY_PROGRESS: string;
  ERROR: string;
};

type SCWidget = {
  bind: (event: string, handler: (data?: unknown) => void) => void;
  unbind: (event: string) => void;
  load: (url: string, options?: Record<string, unknown>) => void;
  play: () => void;
  pause: () => void;
  seekTo: (ms: number) => void;
  setVolume: (vol: number) => void;
  getDuration: (cb: (ms: number) => void) => void;
};

const SC_API_URL = "https://w.soundcloud.com/player/api.js";
const PLACEHOLDER_TRACK = "https://soundcloud.com/noah_site/yang-terdalam";

function buildEmbedUrl(trackUrl: string): string {
  const params = new URLSearchParams({
    url: trackUrl,
    auto_play: "false",
    show_artwork: "false",
    show_comments: "false",
    show_user: "false",
    show_reposts: "false",
    visual: "false",
    buying: "false",
    sharing: "false",
    download: "false",
    show_playcount: "false",
    show_teaser: "false",
  });
  return `https://w.soundcloud.com/player/?${params.toString()}`;
}

/**
 * Hidden bridge between the global Zustand audio store and the SoundCloud Widget API.
 * Mounts a 1x1 off-screen iframe pointed at SC's widget player, then wires its events
 * to play/pause/seek/progress in our store.
 */
export function SoundCloudBridge() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const widgetRef = useRef<SCWidget | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [widgetReady, setWidgetReady] = useState(false);
  const lastUrlRef = useRef<string | null>(null);
  const lastSeekTokenRef = useRef(0);
  const lastPlayingRef = useRef(false);

  const loadTrack = useCallback((widget: SCWidget, url: string, autoPlay: boolean) => {
    lastUrlRef.current = url;
    widget.load(url, {
      auto_play: autoPlay,
      show_artwork: false,
      visual: false,
      buying: false,
      sharing: false,
      download: false,
      callback: () => {
        const state = useAudioStore.getState();
        if (state.currentTrack?.soundcloudUrl !== url) return;

        try {
          widget.setVolume(state.volume * 100);
          if (state.isPlaying) widget.play();
          else widget.pause();
        } catch {}
      },
    });
  }, []);

  // Initialise widget once the SC API script is ready and the iframe ref exists.
  useEffect(() => {
    if (!scriptReady) return;
    if (typeof window === "undefined" || !window.SC?.Widget || !iframeRef.current) return;

    const w = window.SC.Widget(iframeRef.current);
    widgetRef.current = w;
    const events = window.SC.Widget.Events;
    let disposed = false;

    const markReady = () => {
      if (disposed) return;
      setWidgetReady(true);
      const state = useAudioStore.getState();
      const url = state.currentTrack?.soundcloudUrl;
      if (!url) return;

      if (url !== lastUrlRef.current) {
        try {
          loadTrack(w, url, state.isPlaying);
        } catch {}
        return;
      }

      if (state.isPlaying) {
        try {
          w.play();
        } catch {}
      }
    };

    w.bind(events.READY, markReady);

    // In React Strict Mode the first READY listener can be mounted, cleaned up,
    // and re-mounted after the iframe has already emitted READY.
    const readyFallback = window.setTimeout(markReady, 500);

    w.bind(events.PLAY_PROGRESS, (data: unknown) => {
      if (disposed) return;
      const d = data as { currentPosition?: number };
      if (typeof d?.currentPosition === "number") {
        useAudioStore.setState({ progress: d.currentPosition / 1000 });
      }
    });

    w.bind(events.FINISH, () => {
      if (disposed) return;
      useAudioStore.getState().next();
    });

    w.bind(events.PLAY, () => {
      if (disposed) return;
      lastPlayingRef.current = true;
      useAudioStore.setState({ isPlaying: true });
    });

    w.bind(events.PAUSE, () => {
      if (disposed) return;
      lastPlayingRef.current = false;
      useAudioStore.setState({ isPlaying: false });
    });

    return () => {
      disposed = true;
      window.clearTimeout(readyFallback);
      setWidgetReady(false);
      if (widgetRef.current === w) {
        widgetRef.current = null;
      }
      try {
        w.unbind(events.PLAY_PROGRESS);
        w.unbind(events.FINISH);
        w.unbind(events.PLAY);
        w.unbind(events.PAUSE);
        w.unbind(events.READY);
      } catch {}
    };
  }, [scriptReady, loadTrack]);

  // Subscribe to store changes and forward to widget.
  useEffect(() => {
    if (!widgetReady) return;
    const w = widgetRef.current;
    if (!w) return;

    const sync = () => {
      const state = useAudioStore.getState();
      const url = state.currentTrack?.soundcloudUrl;

      // 1. Track URL changed -> load new track
      if (url && url !== lastUrlRef.current) {
        try {
          loadTrack(w, url, state.isPlaying);
        } catch {}
        return;
      }

      // 2. Track removed (e.g., user clicked stop) -> pause
      if (!url) {
        if (lastUrlRef.current !== null) {
          try { w.pause(); } catch {}
          lastUrlRef.current = null;
        }
        return;
      }

      // 3. Play/pause sync (only when state truly differs, to avoid loops)
      if (state.isPlaying !== lastPlayingRef.current) {
        lastPlayingRef.current = state.isPlaying;
        try {
          if (state.isPlaying) w.play();
          else w.pause();
        } catch {}
      }

      // 4. Volume sync
      try { w.setVolume(state.volume * 100); } catch {}

      // 5. Seek - token-based
      if (state.seekToken !== lastSeekTokenRef.current) {
        lastSeekTokenRef.current = state.seekToken;
        try { w.seekTo(state.seekTarget * 1000); } catch {}
      }
    };

    // Initial sync
    sync();

    const unsubscribe = useAudioStore.subscribe(sync);
    return () => unsubscribe();
  }, [widgetReady, loadTrack]);

  return (
    <>
      <iframe
        ref={iframeRef}
        title="SoundCloud audio bridge"
        aria-hidden="true"
        tabIndex={-1}
        src={buildEmbedUrl(PLACEHOLDER_TRACK)}
        allow="autoplay; encrypted-media"
        style={{
          position: "fixed",
          width: 1,
          height: 1,
          left: -9999,
          top: -9999,
          opacity: 0,
          pointerEvents: "none",
          border: 0,
        }}
      />
      <Script
        src={SC_API_URL}
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
        onReady={() => setScriptReady(true)}
      />
    </>
  );
}
