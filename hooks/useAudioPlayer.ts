"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAudioStore } from "@/store/audio-store";

/**
 * Audio player hook — wires the global Zustand state with progress simulation
 * for tracks WITHOUT a real source. When a track has `soundcloudUrl`, the
 * simulator is disabled and progress comes from the SoundCloudBridge.
 */
export function useAudioPlayer() {
  const isPlaying = useAudioStore((s) => s.isPlaying);
  const progress = useAudioStore((s) => s.progress);
  const currentTrack = useAudioStore((s) => s.currentTrack);
  const setProgress = useAudioStore((s) => s.setProgress);
  const togglePlay = useAudioStore((s) => s.togglePlay);
  const next = useAudioStore((s) => s.next);
  const prev = useAudioStore((s) => s.prev);
  const play = useAudioStore((s) => s.play);
  const stop = useAudioStore((s) => s.stop);
  const seekStore = useAudioStore((s) => s.seek);

  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(performance.now());

  // Simulated playback progress for tracks WITHOUT a real source.
  // Tracks WITH `soundcloudUrl` get progress from the bridge.
  useEffect(() => {
    if (!isPlaying || !currentTrack) return;
    if (currentTrack.soundcloudUrl) return; // Real source — skip simulator

    const tick = (now: number) => {
      const dt = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;
      const total = currentTrack.duration;
      const next = Math.min(progress + dt, total);
      setProgress(next);
      if (next >= total) {
        useAudioStore.getState().next();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    lastTickRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, currentTrack, progress, setProgress]);

  const seek = useCallback(
    (value: number) => {
      // For SC-backed tracks, route through the store's `seek` action
      // (which bumps a token the bridge listens to). For mock tracks,
      // setting progress is enough — the simulator picks up from there.
      if (currentTrack?.soundcloudUrl) {
        seekStore(value);
      } else {
        setProgress(value);
      }
    },
    [currentTrack?.soundcloudUrl, seekStore, setProgress]
  );

  return { isPlaying, progress, currentTrack, togglePlay, next, prev, play, stop, seek };
}

