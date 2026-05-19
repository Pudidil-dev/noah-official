"use client";

import { create } from "zustand";

export type Track = {
  id: string;
  title: string;
  album: string;
  artist: string;
  duration: number; // seconds
  cover?: string;
  /** SoundCloud track URL — when present, the SoundCloudBridge handles real playback. */
  soundcloudUrl?: string;
};

type AudioState = {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  progress: number;
  volume: number;
  /** Bumps when the user requests a seek; the bridge listens and applies it. */
  seekToken: number;
  /** Target seconds for the next seek operation. */
  seekTarget: number;
  play: (track: Track, queue?: Track[]) => void;
  togglePlay: () => void;
  stop: () => void;
  next: () => void;
  prev: () => void;
  setProgress: (n: number) => void;
  setVolume: (n: number) => void;
  /** Public seek: sets target, bumps token. Bridge subscribes and forwards to SC widget. */
  seek: (n: number) => void;
};

export const useAudioStore = create<AudioState>((set, get) => ({
  currentTrack: null,
  queue: [],
  isPlaying: false,
  progress: 0,
  volume: 0.85,
  seekToken: 0,
  seekTarget: 0,
  play: (track, queue) =>
    set({
      currentTrack: track,
      queue: queue ?? [track],
      isPlaying: true,
      progress: 0,
    }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  stop: () =>
    set({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      progress: 0,
      seekTarget: 0,
    }),
  next: () => {
    const { queue, currentTrack } = get();
    if (!currentTrack || queue.length <= 1) {
      set({ progress: 0 });
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const nextTrack = queue[(idx + 1) % queue.length];
    set({ currentTrack: nextTrack, progress: 0, isPlaying: true });
  },
  prev: () => {
    const { queue, currentTrack } = get();
    if (!currentTrack || queue.length <= 1) {
      set({ progress: 0 });
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prevTrack = queue[(idx - 1 + queue.length) % queue.length];
    set({ currentTrack: prevTrack, progress: 0, isPlaying: true });
  },
  setProgress: (n) => set({ progress: n }),
  setVolume: (n) => set({ volume: n }),
  seek: (n) =>
    set((s) => ({ seekTarget: n, seekToken: s.seekToken + 1, progress: n })),
}));
