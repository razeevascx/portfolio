"use client";

import { useCallback, useEffect, useRef } from "react";

const source = "/sounds/glass-pin.wav";

export type SoundOptions = {
  volume?: number;
  playbackRate?: number;
  muted?: boolean;
  loop?: boolean;
};

function configure(audio: HTMLAudioElement, options: SoundOptions) {
  audio.volume = Math.max(0, Math.min(1, options.volume ?? 1));
  audio.preservesPitch = false;
  audio.playbackRate = Math.max(0.25, Math.min(4, options.playbackRate ?? 1));
  audio.muted = options.muted ?? false;
  audio.loop = options.loop ?? false;
}

function restart(audio: HTMLAudioElement) {
  audio.currentTime = 0;
  void audio.play().catch(() => {
    // Rapid clicks and browser autoplay policies can interrupt playback.
  });
}

const preference = "glass-pin-muted";
let context: AudioContext | undefined;
let buffer: Promise<AudioBuffer> | undefined;
let current: AudioBufferSourceNode | undefined;
let fallback: HTMLAudioElement | undefined;
let muted = false;

export function loadSoundPreference() {
  try {
    muted = localStorage.getItem(preference) === "true";
  } catch {
    // Keep the in-memory preference when storage is unavailable.
  }
  return muted;
}

export function setSoundMuted(value: boolean) {
  muted = value;
  try {
    localStorage.setItem(preference, String(value));
  } catch {
    // The control still works for this session.
  }
  if (muted) {
    current?.stop();
    fallback?.pause();
  } else {
    playSound();
  }
}

async function playChime() {
  const audio = (context ??= new AudioContext());
  const ready = audio.resume();
  buffer ??= fetch(source)
    .then(response => response.arrayBuffer())
    .then(bytes => audio.decodeAudioData(bytes));
  const [clip] = await Promise.all([buffer, ready]);
  if (muted) return;

  current?.stop();
  current = audio.createBufferSource();
  current.buffer = clip;
  const gain = audio.createGain();
  // The WAV peaks at 0.55, leaving room for a louder tick without clipping.
  gain.gain.value = 1.75;
  current.connect(gain).connect(audio.destination);
  current.start();
}

export function playSound() {
  if (muted || typeof Audio === "undefined") return;
  void playChime().catch(() => {
    buffer = undefined;
    if (muted) return;
    fallback ??= new Audio(source);
    restart(fallback);
  });
}

export function useSound({
  volume = 1,
  playbackRate = 1,
  muted = false,
  loop = false,
}: SoundOptions = {}) {
  const player = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(source);
    player.current = audio;
    return () => {
      audio.pause();
      player.current = null;
    };
  }, []);

  useEffect(() => {
    if (player.current) configure(player.current, { volume, playbackRate, muted, loop });
  }, [volume, playbackRate, muted, loop]);

  const play = useCallback(() => {
    if (player.current) restart(player.current);
  }, []);

  const stop = useCallback(() => {
    const audio = player.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, []);

  return { play, stop };
}
